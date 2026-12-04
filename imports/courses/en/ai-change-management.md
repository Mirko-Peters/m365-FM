# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Change Management: The Manager's Role With Agents (52 characters) |
| Meta description | How managers lead the shift when work moves to Copilot and AI agents: new manager jobs, a 90-day plan, team rituals, four metrics and pitfalls. (143 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/ |
| Main keyword | AI change management |
| Search intent | Informational and practical: leaders and managers who roll out Copilot and agents want to know what their own role becomes, how to lead a team through the shift, how to talk about jobs, and how to tell whether the change works |
| Secondary keywords | change management for AI agents, manager role AI transformation, leading teams with AI agents, Copilot change management, psychological safety AI adoption, human-agent teams, weekly system review, AI adoption metrics |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4065 (`wc -w`, H1 to end of conclusion, 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI change management managers role agents workforce transition". The fetch budget of the draft session ran out before the top results could be opened, so the first four rows are based on titles and snippets. In Round B a second search ("AI change management guide managers 2026") was run and two ranking guides were opened. The Microsoft Work Trend Index 2026, which most of these pages build on, was read in full.

| Page | What it covers (from title and snippet) | Gaps |
|---|---|---|
| mckinsey.com "How to close the agentic adoption gap" | Strategy-level view of agent adoption | Not about Microsoft 365; no team-level rituals or tools |
| cio.com "Preparing your workforce for AI agents: A change management guide" | Change management steps for IT leaders | Generic; no Microsoft data sources or limits |
| salesforce.com "AI workforce management" | Vendor view on managing humans and agents | Tied to another platform |
| fastcompany.com "The rise of the AI manager" | Opinion on the manager's new role | No practical plan or metrics |
| FranklinCovey "How Leaders Drive Successful AI Change Management" (July 2026, opened, about 1,500 words) | People over technology, trust, modeled behavior, own survey data | No agents, no Microsoft 365, no metrics, no team rituals |
| Udemy Business "AI change management guide" (July 2026, opened, about 1,900 words) | Definition, leadership councils, upskilling, communication, outcome metrics | No agents or Microsoft 365; manager rituals only as briefings; ends in a product pitch |

**Gaps this article fills:** the manager as the main lever with current Microsoft research numbers (2026 Work Trend Index), the move from supervising output to designing the system, a 90-day plan for one team, an agenda for a weekly system review, four metrics with their data sources and limits in Microsoft 365 as of December 2026, the three cases from the unit video with lessons, and how to talk about jobs. What a digital coworker is (unit 11), why rollouts fail and what workplace analytics show (unit 9), skills and upskilling (unit 4) and agent sprawl (unit 13) are left to those units.

---

# AI Change Management: Leading Your Team When Work Moves to Agents

*Updated: December 4, 2026 · Reading time: about 17 minutes*

> **Short answer:** AI change management is the work of moving people, workflows and incentives to a new way of working with AI. For Copilot and agents it is mostly a manager's job, not an IT project. Microsoft's 2026 Work Trend Index attributes 67% of reported AI impact to organizational factors such as culture, manager support and talent practices, and only 32% to individual skills [1]. Managers who model AI use, set quality standards for AI work and make experiments safe see clearly better results in their teams [1]. The practical shift is from checking each AI output to designing the workflow, owning the agents in it and reviewing the system every week.

> **Key takeaways**
> - The manager is the lever. When managers modeled AI use, employees reported a 30-point lift in trust in agentic AI in a Microsoft study [1].
> - Stop the "prompt-and-correct" loop. If a manager rewrites every AI draft, the team has added a step, not saved one.
> - Five manager jobs change: redesigning workflows, setting quality standards, owning agents, making experiments safe and explaining what happens to roles.
> - Only 13% of AI users say they are rewarded for reinventing work with AI, even when results fall short [1]. Incentives are part of change management.
> - Run a short weekly system review and track four numbers: cycle time, rework rate, decision latency and incident rate.
> - Microsoft's Cloud Adoption Framework warns that agents with roles at stake "stall without a deliberate change plan" [2].

> **About this unit:** This article is unit 12 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Previous unit: [AI agents as coworkers](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/). Next unit: [Stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).

## Why the manager decides whether AI changes anything

Most AI programs start with licenses and training. Both are needed. Neither decides the result. Microsoft's 2026 Work Trend Index, based on about 20,000 knowledge workers who use AI in 10 markets, found in its statistical model that organizational factors account for 67% of reported AI impact and individual factors for 32% [1]. The report says it plainly: "The real question isn't whether people have the right skills" [1].

Managers sit at the point where those organizational factors become daily reality. The same report cites a separate Microsoft People Science study of 1,800 workers with these results [1]:

| What the manager did | What employees reported |
|---|---|
| Modeled AI use openly | 17-point lift in AI value, 22-point lift in critical thinking about AI, 30-point lift in trust in agentic AI |
| Created psychological safety for experiments | Up to 20 points higher AI readiness and value; 1.4 times more likely to be high-frequency users of agentic AI |

The most advanced users, which Microsoft calls Frontier Professionals, are also more likely to say their manager openly uses AI (85% vs. 64%) and sets quality standards for AI work (83% vs. 57%) [1].

These are self-reported survey results, and the report calls its findings statistical associations, not causal effects [1]. Still, the direction matches what Microsoft learned in its own Copilot rollout two years earlier: "unless managers were fully bought in and saw the value of Copilot, they weren't able to be champions" for their teams, which led Microsoft to build manager-specific training [3].

The report also names the brake. 65% of AI users fear falling behind, yet 45% say it feels safer to focus on current goals than to redesign work. Only 13% say they are rewarded for reinventing work with AI even if results fall short. Only 26% say their leadership is clearly and consistently aligned on AI [1]. Microsoft calls this the "Transformation Paradox". In plain words: people want to change, but the system around them rewards not changing.

## The prompt-and-correct trap

The video of this unit starts with a pattern most managers will recognize. A manager spends ten minutes writing a prompt, then twenty minutes fixing an inconsistent or badly formatted result. The AI is treated like a junior intern: vague instruction, wait for a draft, correct by hand. The video calls this the prompt-and-correct trap.

The problem is not the AI. The problem is where the manager stands in the process. If the manager has to touch every file before it goes to a customer, the AI has not removed work. It has added a middle step to the manager's morning. And because AI is fast, a broken process now produces broken output faster.

Three signs that a team is in the trap:

- The same corrections come back every week: tone, format, missing numbers, wrong source.
- People use AI alone, each with private prompts, and nobody shares what works.
- The manager is the bottleneck for every AI-assisted deliverable.

The way out is not better prompting by the manager. It is fixing the inputs and the workflow so the output is right more often, and then reviewing samples instead of everything.

**A note on the video's numbers.** The video says that about 80% of AI pilots do not reach production. It gives no source, and we did not find a Microsoft source for that figure. Microsoft's Cloud Adoption Framework makes a related point without a number: "Many organizations run dozens of pilots and scale none of them. Pilots without stop criteria rarely end" [2]. Use that wording rather than the 80% figure. The video also uses the term "Copilot Coworker" for the agentic Copilot experience. In current Microsoft naming, that is Copilot Cowork, which became generally available on June 16, 2026 [11].

## From supervisor to system architect: five manager jobs

The video's central idea is that managers must stop supervising AI output and start designing the system in which people and agents work. Microsoft's 2026 report says something similar from the other side: employees redesign their work around intent and review, leaders redesign processes around outcomes and agent autonomy, IT manages agents as entities with identities, permissions and lifecycle, and security builds in monitoring and auditability [1].

For a team manager, that turns into five concrete jobs.

### 1. Redesign the workflow, not the prompt

Map one recurring workflow on a single page: inputs, steps, handovers, approvals, output. Mark the steps where AI or an agent can do the work, and the steps where a person must decide. Then fix the inputs. In the video's first case, the pilot only started to work after the team cleaned up the SharePoint content the AI was reading. Unit 7, [Information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/), covers that groundwork.

### 2. Set quality standards for AI work

Write down what "good" means for each AI-assisted deliverable: sources it must use, what must always be checked by a person, format, tone. That is exactly what Frontier Professionals report their managers do (83% vs. 57%) [1]. Keep prompts and instructions that meet the standard in a shared, versioned library so the team stops reinventing them. The video recommends versioned prompt libraries for the same reason.

### 3. Own the agents your team relies on

When an agent becomes part of the workflow, someone in the business owns it. Microsoft's guidance: "The business function that relies on an agent owns its outcomes. It also accepts the agent's residual risk" [2]. In Agent 365 the owner is visible for every agent, and agents without owners are flagged for action [7][8]. For most team agents, that owner is the manager or a named team member, not IT.

### 4. Make it safe to experiment

Psychological safety is not a soft extra. It was linked to up to 20 points higher AI readiness in Microsoft's study [1]. Practical steps:

- Use AI visibly yourself, including the times it got something wrong.
- Give the team protected time for experiments, with a short write-up instead of a success target.
- Separate "this experiment failed" from "you failed".
- Brainstorm AI opportunities as a team. Frontier Professionals report doing this with their teams far more often (63% vs. 32%) [1].

### 5. Explain what happens to roles

People ask one question first: what does this mean for my job? Answer it early and honestly (see the section on talking about jobs below). The Cloud Adoption Framework notes that agents which "threaten established roles or habits" stall without a deliberate change plan [2].

## A 90-day plan for one team

Change works best one team and one workflow at a time. Microsoft's own early lesson was that teams that adopt together learn faster than individuals [3]. Here is a plan we use as a starting point. It is our recommendation, not a Microsoft template.

| Phase | What the manager does | Output |
|---|---|---|
| Days 1 to 14: baseline | Pick one recurring workflow. Measure today's cycle time, rework and incidents for four weeks back. Talk to the team about what will change and what will not. | One-page workflow map, baseline numbers, list of team concerns |
| Days 15 to 45: redesign | Fix the inputs (files, lists, templates). Write the quality standard. Build the shared prompt or agent instructions. Decide which steps need a human approval. Agree an owner for each agent. | Standard, prompt library or agent, approval points, named owners |
| Days 46 to 75: run and review | Run the new workflow. Hold the weekly system review. Fix the system, not each output. | Weekly notes, first trend in the four metrics |
| Days 76 to 90: decide | Compare against the baseline. Decide: scale to the next team, improve, or stop. Write down what the team learned so the next team starts further ahead. | Go, improve or stop decision, written playbook |

Two rules make the plan work. First, set the stop criteria on day one. Microsoft's warning about pilots without stop criteria applies to every team plan [2]. Second, keep the budget visible. Cowork is off by default and admins can set spending limits at tenant, group and user level [11]. Agree the limit for your team before the redesign starts, so cost is a design input and not a surprise.

## Talking about jobs and roles

No change plan survives the rumor that agents will replace the team. Leaders should talk about it before the rumor starts.

Microsoft's framing in its research is human-agent teams in which people set direction and take responsibility for outputs [1][4]. In the 2026 report, 86% of AI users treat AI output as a starting point and say they "stay responsible for the thinking" [1]. WorkLab also expects new roles to oversee agents, such as tracking performance, leading deployment and monitoring the balance between people and agents, and says roles and responsibilities will need to be redefined [5].

That gives managers honest material for the conversation. Avoid promises you cannot keep, such as "no job will change". Say what you know:

- **Which tasks move.** Name them. "The agent will draft the weekly status report from the project lists. You will review and add the judgment."
- **Which tasks stay and grow.** Customer relationships, exceptions, decisions with consequences, quality review, owning agents.
- **What new skills are needed.** Writing clear instructions, reviewing AI work, owning an agent. Unit 4, [Upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/), covers how to plan that.
- **How performance will be judged.** If people are measured only on current output, they will not take time to redesign work. That is the Transformation Paradox again [1].
- **What you do not know yet.** Say it, and say when you will know more.

One practice from the 2026 report is worth copying: Frontier Professionals are more likely to do some work without AI to keep their skills sharp (43% vs. 30%) [1]. Make that acceptable in your team. A team that can still do the work without the agent can also judge the agent's work.

## The weekly system review

The video recommends replacing ad-hoc fixing with a fixed ritual: a weekly review of the system. In our experience 30 minutes are enough for one team. The point is to look at patterns, not single outputs.

**Agenda (30 minutes):**

1. **Numbers (5 minutes).** The four metrics below, compared with last week and the baseline.
2. **Rework patterns (10 minutes).** What did people correct most often this week? Is the cause the input data, the instructions or the process?
3. **Incidents and near misses (5 minutes).** Anything sent, shared or changed that should not have been. What approval point would have caught it? See unit 14, [Runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).
4. **Agent check (5 minutes).** Does every agent still have an owner? Is its scope still right? Is cost within the limit?
5. **One change (5 minutes).** Agree one change to the system for next week, and who makes it.

This answers the three questions the 2026 report says organizations need an evaluation infrastructure for: who reviews agent performance, who can update agent workflows, and how a local win gets scaled [1].

## Four metrics that show the system works

The video proposes four metrics. They are not Microsoft metrics, but they are simple, they work for any workflow and they measure the system rather than individual people.

| Metric | What it measures | How to get it in practice | Watch out for |
|---|---|---|---|
| Cycle time | Time from request to finished deliverable | Timestamps in Planner, lists or ticket systems | Faster but wrong is not better; read it with rework |
| Rework rate | Share of AI-assisted outputs that needed significant correction | A simple tag or count in the weekly review | Define "significant" once and keep it |
| Decision latency | Time from "information ready" to "decision made" | Approval timestamps, meeting notes | Agents can prepare faster than people decide; that shows where the real bottleneck is |
| Incident rate | Wrong actions, data exposure, complaints per period | Incident log, security alerts, agent risk view | Zero reported incidents can mean nobody reports |

Microsoft tools help with parts of the picture, with clear limits as of December 2026:

- **Copilot Dashboard.** It shows readiness, adoption, impact and sentiment, and is available to Microsoft 365 business and enterprise customers without a paid Viva Insights or Copilot license for the viewer [6]. Agent insights need at least 50 Viva Insights or Copilot licenses, and agent adoption is in public preview [6]. Metrics are hidden for groups below the minimum group size [6]. Microsoft itself says "Copilot is not likely to be solely responsible for any metric differences shown in the dashboard" [6]. Use it for adoption trends, not as proof of business results.
- **Agent 365.** The registry shows owner, usage and risks per agent, and cost management shows Copilot Credit usage with spending limits [7]. That covers the agent check in the weekly review.
- **Your own baseline.** None of these tools knows your cycle time or rework. Those numbers come from your own process data. As the Cloud Adoption Framework puts it: "Claims of improvement lack credibility without a baseline" [2].

What workplace analytics can and cannot show is the topic of unit 9, [Why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/).

## Three cases from the video, and what they teach

The video uses three cases. The details are the video's, presented as examples. The lessons are what matter for leaders.

**Case 1: the pilot that never scaled (financial services).** A pilot showed promise in a small group, but results did not hold when more people joined. The fix in the video was not more training. It was cleaning up the SharePoint content the AI used and building a shared, versioned prompt library. *Lesson:* scale the system, not the license count. If the inputs are messy for ten people, they are messy for a thousand.

**Case 2: Power Platform app sprawl (logistics).** Enthusiastic teams built many apps and flows without a plan, and nobody knew which ones mattered. The fix was an environment strategy: clear places for personal, team and production work. *Lesson:* the same will happen with agents. An agent built by one enthusiast that becomes critical "requires formal ownership and operational accountability" [2]. Unit 13, [Stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/), covers the governance side.

**Case 3: governance vacuum vs. gatekeeper (healthtech).** One side wanted speed without rules, the other wanted approval for everything. The video's answer was to build policy into the data flow with Microsoft Purview, so protection travels with the data instead of depending on a gatekeeper. *Lesson:* managers should not choose between speed and control. Ask for controls that run in the background, such as labels and data loss prevention, so the team can move fast inside safe limits. Agent 365 uses Purview to help stop agents from oversharing [7].

The video ends with WorkIQ as an "intent layer" for Copilot. Microsoft's current name is Work IQ, which it describes as a "workplace intelligence layer" that lets agents reason over organizational data, context and tools with permission-aware governance [12]. Treat the video's "intent layer" framing as its own interpretation. For leaders, the lasting point is the same as in the other cases: agents work well only on top of clean data and clear intent.

## Worked example: a finance team moves its month-end report to agents

The company and numbers are invented for illustration.

**Situation.** Tom leads a finance team of six. The month-end management report takes four working days. Two people collect numbers and comments from mails, Excel files and Teams chats. Tom rewrites most of the commentary because the tone and level of detail vary.

**Baseline (days 1 to 14).** Cycle time: four days. Rework: Tom changes about 70% of the commentary. Decision latency: two days between "draft ready" and the controller's sign-off. Incidents: one wrong number reached the board in the last six months.

**Redesign (days 15 to 45).** The team moves all inputs into one SharePoint library with a fixed folder per month. Tom writes a one-page standard: sources, structure, tone, three numbers that a person must always check. The team writes one shared, tested Cowork prompt to collect the comments and draft the commentary. Cowork works with each user's own permissions and asks before sending anything [9]. Sending the report stays a human step. Tom is named owner of the instructions. The admin sets a credit limit for the team group [11].

**Run (days 46 to 75).** In the weekly reviews the team sees that most rework comes from one business unit that sends comments as images in chat. They agree a simple template. Rework drops week by week. Decision latency stays at two days, which shows the real bottleneck is the sign-off meeting, not the drafting.

**Decide (days 76 to 90).** Cycle time is down to two days. Tom changes about a quarter of the commentary. The team moves the sign-off to a fixed slot on day two. The decision: scale the approach to the quarterly forecast, keep the human checks on the three numbers, review again in three months.

**What made the difference.** Not the tool. The clean input library, the written standard, the weekly review and a manager who stopped rewriting and started fixing the system.

## Common AI change management mistakes

**Leaving change to IT.** IT can enable Copilot and agents. Only managers can change how work is done and rewarded.

**Training everyone the same way.** "Uniform training for every employee spends budget on skills that many people won't use" [2]. Train managers first, then by role.

**Measuring usage instead of outcomes.** Active users and prompt counts show adoption. They do not show faster cycle times or fewer errors [6].

**Rewarding only current output.** If redesign time is not recognized, people will not spend it [1].

**Hiding the manager's own use.** Managers who do not use AI visibly send a signal, whatever they say [1].

**Unowned agents.** An agent the team relies on without an owner becomes a risk the day something goes wrong [2][8].

**Pilots that never end.** Set stop criteria on day one [2].

## Licensing and limits as of December 2026

Change plans depend on what is switched on. As of December 2026:

- **Copilot Cowork** is generally available, needs the Microsoft 365 Copilot license, is off by default and is billed in Copilot Credits; pay-as-you-go is "priced at $0.01 per Copilot Credit" [11]. Admins set spending limits at tenant, group and user level [11].
- **Autopilot** is a Frontier preview with its own identity, mailbox and calendar. "Availability and capabilities may change" [10]. Do not build a team plan on it yet unless you are in the preview.
- **Agent 365** is generally available for commercial customers and licensed per user [7]. Important governance actions such as approving agent requests or assigning ownership need the AI Administrator or Global Administrator role [8]. Managers own agents in the business, but they need IT to make those settings.
- **Copilot Dashboard** is available to business and enterprise tenants; agent insights need 50 or more Viva Insights or Copilot licenses [6].

## FAQ

### What is AI change management?

It is the work of helping people and teams change how they work when AI takes over parts of it. With agents, it covers redesigning workflows, setting quality standards, assigning owners, making experiments safe, explaining role changes and measuring whether the new system works.

### What is the manager's role in AI adoption?

Managers model AI use, set standards for AI work, own the agents their team relies on, protect time for experiments and explain what changes for each role. Microsoft's research links these behaviors to higher AI value and trust in agentic AI [1].

### Why do Copilot pilots stall?

Often because the pilot adds licenses without changing the workflow, the data or the incentives. Managers then fix each output by hand. Microsoft also warns that pilots without stop criteria rarely end [2]. Unit 9 covers the common rollout mistakes in detail.

### How do I talk to my team about AI agents replacing jobs?

Be specific about which tasks move to agents, which tasks stay and grow, which skills are needed and how performance will be judged. Say what you do not know yet. Microsoft's research frames the future as human-agent teams in which people set direction and stay responsible for outputs [1][4].

### Which metrics show that AI change is working?

Use process metrics that you can baseline: cycle time, rework rate, decision latency and incident rate. Adoption data from the Copilot Dashboard helps, but Microsoft notes Copilot is not likely to be solely responsible for metric differences [6].

### What is psychological safety in AI adoption?

It means people can try AI in their work, report what failed and suggest changes without fear of blame. In a Microsoft study, employees whose managers created this safety reported up to 20 points higher AI readiness and were 1.4 times more likely to be frequent users of agentic AI [1].

### Who owns an AI agent in a team?

The business function that relies on it owns its outcomes and residual risk [2]. Name a person, often the manager or a team member, and record the owner in Agent 365 [7][8].

## Conclusion and next steps

AI change management for agents is a leadership task. The research is consistent: organizational factors, and above all managers, decide most of the value [1]. The practical shift for managers is from supervising each AI output to designing the system: clean inputs, a written standard, owned agents, safe experiments and honest talk about roles. A weekly system review and four simple metrics show whether the system improves.

Next steps:

- Pick one workflow in your team and start the 90-day plan with a baseline.
- Use AI visibly this week, and share one thing that did not work.
- Put the weekly system review in the calendar.
- Continue with unit 13, [Stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/), for the governance that keeps agents useful, or go back to unit 11, [AI agents as coworkers](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/).
- See all units on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Copilot adoption, agents and governance in Microsoft 365.

# Sources

1. 2026 Work Trend Index Annual Report: Agents, human agency, and the opportunity for every organization. Microsoft WorkLab, May 5, 2026. https://microsoft.com/en-us/worklab/work-trend-index/agents-human-agency-and-the-opportunity-for-every-organization (S)
2. Business strategy for AI agents. Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-nz/azure/cloud-adoption-framework/ai-agents/business-strategy-plan (S)
3. A year with Copilot: What Microsoft has learned about AI at work. Microsoft WorkLab, February 27, 2024. https://microsoft.com/en-us/worklab/our-year-with-copilot-what-microsoft-has-learned-about-ai-at-work (S)
4. 2025 Work Trend Index Annual Report: The year the Frontier Firm is born. Microsoft WorkLab, April 23, 2025. https://www.microsoft.com/en-us/worklab/work-trend-index/2025-the-year-the-frontier-firm-is-born (S)
5. AI at work: How human-agent teams will reshape your workforce. Microsoft WorkLab, April 11, 2025. https://www.microsoft.com/en-us/worklab/ai-at-work-how-human-agent-teams-will-reshape-your-workforce (S)
6. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers. Microsoft Learn, updated November 2026. https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
7. Microsoft Agent 365 overview. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
8. Agent overview and management in the Microsoft 365 admin center (Agent 365). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-agents (S)
9. Copilot Cowork FAQ. Microsoft Learn, last updated November 18, 2026. https://learn.microsoft.com/en-us/copilot/cowork/cowork-faq (S)
10. Autopilot (Frontier) in Microsoft Copilot: overview. Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/overview (S)
11. Copilot Cowork is now generally available. Microsoft 365 Blog, June 16, 2026. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
12. Work IQ overview. Microsoft Learn, last updated November 19, 2026. https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/ (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No source article existed for this course. Written from the unit video (wDvRLp4_fhc: English summary and German transcript) and Microsoft sources opened on December 4, 2026.
- Outdated or unsourced in the video: "about 80% of AI pilots do not reach production" (no source; replaced with the CAF wording [2]); "Copilot Coworker" naming (now Copilot Cowork, GA June 16, 2026 [11]); WorkIQ as "intent layer" treated as product outlook, not verified.
- The three cases and the four metrics are the video's; the lessons, the 90-day plan, the review agenda and the worked example (fictional team) are our recommendations without a Microsoft source.
- [3] is from February 2024 and used only for Microsoft's early rollout lesson on managers and team adoption.
- Not verified: Microsoft adoption site resources (champions, success kit) could not be opened because the shared fetch budget ran out, so they are not cited.
- Competitive analysis based on search titles and snippets only (fetch budget exhausted).
- Kept out to avoid overlap: digital coworker definition (unit 11), rollout mistakes and analytics in depth (unit 9), upskilling plan (unit 4), agent sprawl (unit 13), checkpoint design (unit 14).
- Volatile, recheck monthly: Copilot Dashboard thresholds and preview status [6], Cowork price [11], Autopilot preview [10], Agent 365 roles [8].
- Word count H1 to end of conclusion (`wc -w`): 4003

### Round A: fact check 2026-12-04

- Re-opened today: 2026 Work Trend Index [1]: 20,000 AI users in 10 markets, 67/32 split (model-based importance shares), manager modeling and psychological safety figures (separate People Science study of 1,800 workers), 85/64, 83/57, 65/45/13/26, Transformation Paradox, 86%, 43/30, associations not causal: confirmed. CAF quotes [2], Agent 365 [7], manage agents and AI Administrator role [8], Cowork FAQ [9], Autopilot preview [10], Cowork GA blog [11], dashboard [6]: confirmed.
- Corrected: 63% vs. 32% brainstorming figure is about Frontier Professionals and their teams, not Frontier Firms [1]; added "statistical model" and the separate study's size; Agent 365 "business value view" wording replaced with cost management and Copilot Credit usage [7]; WorkIQ now named Work IQ, a "workplace intelligence layer" with new source [12].
- Open: Microsoft adoption site champions pages still not cited; Work IQ GA or preview status not stated on [12].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer now first defines AI change management (generic intent) before narrowing to managers and agents.
- SEO: meta title 52, description 143 characters; keyword added to an H2 ("Common AI change management mistakes"); FAQ 7; course page 2x; prev (unit 11) and next (unit 13) links correct. Competitive analysis: two ranking guides (FranklinCovey, Udemy Business) opened and added.
- Expert: worked example no longer implies a Cowork "shared instructions" feature; now a shared, tested prompt. Work IQ named without GA or preview claim.
- Word count updated: 4065.
