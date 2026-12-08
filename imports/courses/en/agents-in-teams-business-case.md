# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Agents in Microsoft Teams: Business Case and Risks (53 characters) |
| Meta description | Should you roll out AI agents in Microsoft Teams? Value, real costs in Copilot Credits, the risks leaders own and a scoring model for each agent. (145 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/agents-in-teams-business-case/ |
| Main keyword | AI agents in Microsoft Teams |
| Search intent | Decision support for leaders: "Are AI agents in Teams worth it, what do they really cost, what can go wrong, and how do we decide which agents to allow?" Audience: business and IT leaders, AI program leads, risk and compliance owners |
| Secondary keywords | Teams agents business case, Facilitator agent Teams, Channel Agent Teams, Copilot Credits cost, agent risk assessment, Teams agent governance, built-in Teams agents |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4577 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI agents in Microsoft Teams business case risks governance".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Inside Track "Reimagining how we collaborate with Microsoft Teams and AI agents" (2025, modified August 2026) | 2,500 | real internal use cases: Facilitator, Copilot Studio agents, SharePoint retrieval agents | no numbers, no costs, almost nothing on risk or failure cases |
| Microsoft Inside Track "Becoming a Frontier Firm" guides | 2,000+ | Microsoft's own deployment story | written from Microsoft's view, no decision model for other companies |
| Microsoft Learn, Teams admin center "Overview of agent and app management" | 1,800 | exact admin paths for allowing and blocking agents | admin how-to only, no value or cost view |
| Partner blogs and vendor guides (governance frameworks, "Teams AI agents" listicles) | 1,500 to 3,000 | checklists | often outdated licensing, generic risk lists, no Teams-specific compliance gaps |

**Gaps this article fills:** The top results either sell the idea or explain the admin clicks. None helps a leader decide, agent by agent, whether the value beats the cost and the risk. This article separates the four kinds of agents people meet in Teams, puts real cost mechanics next to the value (Copilot licenses, Copilot Credits rates, the 125% overage block), lists Teams-specific compliance gaps that Microsoft documents but rarely highlights (Facilitator notes and eDiscovery, labels, guests), and gives a scoring model and a one-page business case that leaders can use in a steering meeting. Day-to-day operation of agents is left to the next unit.

---

# AI Agents in Microsoft Teams: Business Case, Costs and Risks for Leaders

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** AI agents in Microsoft Teams pay off when they remove a repeated, measurable piece of team work, such as meeting notes, status reports or the same internal questions asked every week. The built-in agents (Facilitator and Channel Agent) are the cheapest start because they come with the Microsoft Copilot license and are governed in the Teams admin center [2][3]. Every agent also brings risk through what it remembers, what it can see and what it can do, so each one needs an owner, a risk tier and a cost estimate before it reaches users.

> **Key takeaways**
> - People meet four kinds of agents in Teams: built-in Teams agents, Copilot agents built in Agent Builder or Copilot Studio, third-party agents from the store, and custom-built agents. Each has a different cost and control point.
> - Facilitator is included with a Microsoft Copilot license, but its notes are not automatically collected for eDiscovery and don't inherit the meeting's sensitivity label (as of December 2026) [2].
> - For Microsoft 365 Copilot licensed users, internal agents in Copilot are not charged in Copilot Credits. Autonomous agent flows, unlicensed users and some features are charged (as of December 2026) [4].
> - When a tenant reaches 125% of its prepaid capacity, Copilot Studio agents in that environment stop answering, also in running conversations [4].
> - Score every agent on value, data reach, autonomy and cost before you approve it. Agents with high autonomy need a human checkpoint and a named owner.
> - Start with three steps: list the agents you already have, rank them by risk and autonomy, and test one critical agent hard.

> **About this unit:** This is unit 19 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The previous unit covers [choosing platforms and buying solutions](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/). The next and final unit explains [how to run Copilot agents day to day](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/).

## Why Teams is where the agent question gets real

Employees meet AI agents where they already work: in meetings, channels and chats. That makes Teams the place where an agent strategy earns trust or loses it.

Two things change when an agent moves into Teams.

1. **The audience grows.** A Copilot agent that one person uses in Copilot Chat affects one person. An agent in a channel or a meeting writes notes, status reports and answers that a whole team reads and acts on.
2. **The agent becomes social.** In a meeting, people who never chose the agent still see its output. Microsoft documents this for Facilitator: unlicensed users can't prompt it, but they see other people's prompts, its answers and its notes [2].

The second video of this unit calls agents "digital colleagues" with memory, permissions and tool access. That framing is useful for leaders because it moves the question from "Is this a nice feature?" to "Would I hire this colleague, for which job, and who supervises them?" Unit 11 covers that idea in depth in [AI agents as digital coworkers](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agents-digital-coworkers/). This unit stays practical: value, cost, risk and the decision.

## The four kinds of agents in Teams

"Agents in Teams" are not one thing. Cost model, risk and the person who can switch them off differ by type.

| Type | Examples | Who builds it | Cost model (as of December 2026) | Main control point |
|---|---|---|---|---|
| Built-in Teams agents | Facilitator in meetings, Channel Agent in channels | Microsoft | included with a Microsoft Copilot license, subject to capacity [2] | Teams admin center, **Teams apps > Built-in Teams agents** [1] |
| Copilot agents built by your people | Agent Builder agents, Copilot Studio agents published to Teams and Copilot | business makers, CoE | no Copilot Credits for licensed users in many internal scenarios; credits for others [4][6] | Microsoft 365 admin center agent registry, Power Platform admin center [7][8] |
| Third-party agents | agents from software vendors in the Teams store | vendors | vendor license plus your Microsoft licenses | Teams admin center org-wide settings and app centric management [1] |
| Custom-built agents | agents your developers build with the Microsoft 365 Agents SDK | IT or partners | development, hosting and run costs | your own engineering process plus Teams and Entra controls |

Two consequences follow for the business case.

- **Built-in first.** Built-in agents need no build project. If Facilitator solves the meeting problem, a custom bot is wasted money.
- **Custom last.** The first video of this unit explains why do-it-yourself agents in Microsoft 365 often fail: weak identity handling, lost conversation state, hand-written channel code and missing governance. The video's point stands. A custom agent is a software product with its own lifecycle, not a quick win. Choose it only when no built-in, Copilot Studio or vendor option fits. Unit 18 helps with that choice in [choosing AI platforms](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/).

## Where the value actually comes from

Agents in Teams create value in three places. Each one can be measured with numbers you already have.

### 1. Meetings

Facilitator keeps meetings on track. It surfaces the agenda, tracks progress and captures highlights in real time. Its generally available features include shared live notes in the **Notes** tab, Q&A from meeting and web content, timeline reminders at midway and wrap-up, and creating a Word document from the meeting [2]. Task tracking with Planner and PowerPoint creation are in public preview (as of December 2026) [2].

**What to measure:** time spent writing minutes and follow-up mails, the share of meetings with written decisions, and how often actions are lost. One person spending 30 minutes on minutes for a recurring meeting is a clear baseline.

### 2. Channels and projects

Channel Agent "gives every project an extra teammate." It drafts and shares AI status reports, schedules meetings, manages team tasks and answers questions, and it can be connected to the channel's meetings to widen its knowledge [3]. It is in public preview (as of December 2026) [3]. There can be only one Channel Agent per channel, private channels are not supported, and tenants that use Customer Key can't use it [3].

**What to measure:** hours spent on weekly status reports, questions that new team members ask in the channel, and how long it takes to answer them.

### 3. Repeated questions and processes

Copilot agents built in Agent Builder or Copilot Studio answer the same internal questions every day: HR policies, IT how-tos, product information, approval steps. When published to Teams, they sit where the questions are asked.

**What to measure:** ticket volume and handling time at the help desk or in HR, before and after. Unit 3 explains how to measure this honestly in [is Copilot worth it](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/), including why self-reported time savings are weak evidence.

### What does not count as value

- "Everyone has an agent now." The number of agents is an activity metric, not value.
- A demo that worked once. Value is a repeated task done faster or better, measured over weeks.
- Time saved for one person that creates review work for five others.

## The cost side: licenses, credits and people

A business case for agents in Teams has three cost blocks. Leaders tend to see only the first.

### Licenses

The built-in Teams agents need a Microsoft 365 base license, a Teams license and a Microsoft Copilot license for each user who prompts them [2]. Microsoft 365 Copilot lists at $30 per user per month, billed yearly (as of December 2026) [6]. Facilitator is "subject to available capacity" [2], which means Microsoft can limit availability.

If your users have Microsoft 365 without Teams, they also need separate Teams licenses for Facilitator [2].

### Copilot Credits

Copilot Credits are the unit of consumption for agents [5]. The Copilot Studio billing table, as of December 2026, includes these rates [4]:

| Agent feature | Copilot Credits | For a Microsoft 365 Copilot licensed user |
|---|---|---|
| Classic answer | 1 | no charge |
| Generative answer | 2 | no charge |
| Agent action | 5 | no charge |
| Tenant graph grounding for messages | 10 | no charge |
| Agent flow actions, per 100 actions | 13 | no charge |
| Content processing tools, per page | 8 | no charge |

The "no charge" column has conditions that matter for Teams scenarios [4]:

- It applies to employee-facing agents that run under the identity of the signed-in Microsoft 365 Copilot user.
- Agent flows are free only when the agent calls the flow while a licensed user is interacting with it. Autonomous runs, for example started by an event or by Power Automate, are charged at the standard rate.
- Computer-using agents and agents powered by the Microsoft Copilot harness are not covered.
- Generative answers are charged unless the agent was built in Agent Builder and the answer doesn't use tenant graph grounding.
- Fair usage limits apply.

Copilot Credits are sold in prepaid capacity packs of 25,000 credits per month [5]. Microsoft lists a pack at $200 per month (as of December 2026) [6], which works out to $0.008 per credit. A pay-as-you-go meter is also available without up-front commitment [6]. Credits are replenished at the start of each monthly billing period [5].

**The 125% rule.** When a tenant reaches 125% of its prepaid capacity, the agents in that environment are blocked. A blocked agent stops responding, even in conversations already in progress, and shows the message "This agent is currently unavailable. It has reached its usage limit." [4]. Users with a Microsoft 365 Copilot license might not be blocked [4]. Environments that bill overage to pay-as-you-go are not blocked [4]. For a leader this is a business continuity question: an agent that a team depends on must not stop on the 20th of the month because nobody watched the meter. The next unit, [running Copilot agents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/), shows how to watch it.

### People

The cost block that never appears in vendor calculators:

- **An owner per agent** who keeps its knowledge current and answers for its behavior.
- **Review time** when outputs must be checked before they are used.
- **Admin time** for approvals, access changes and incidents.
- **Training** so that users and managers know how to prompt, check and escalate.

The second video stresses the last point: managers become supervisors of digital workers and need prompting, verification and oversight skills. Unit 4 covers this in [upskilling and hidden costs](https://www.m365.fm/learn/course/ai-transformation-leader/ai-upskilling-hidden-costs/).

## The risk side: memory, permissions, tools

The second video of this unit names three essentials of every agent: memory, permissions and tools. It is a simple model that works well in a steering meeting.

| Essential | Question to ask | Teams-specific example |
|---|---|---|
| Memory | What does the agent keep, where and for how long? | Facilitator stores meeting data as a `.loop` file in the **Meetings** OneDrive folder of the person who started it; the same page says Loop file generation ended July 31, 2026, so confirm the location [2] |
| Permissions | What can it see, and on whose behalf? | Channel Agent gets permission to collect information from the knowledge sources and meetings you add to it [3] |
| Tools | What can it change or send? | Channel Agent schedules meetings, manages tasks and shares status reports [3] |

### Compliance gaps that leaders must know

Microsoft documents several limits for Facilitator notes that compliance teams care about (as of December 2026) [2]:

- AI-generated meeting notes are **not automatically collected** as cloud attachments in Microsoft Purview eDiscovery.
- **Retention labels** are not supported for cloud attachments in AI-generated notes.
- Notes **don't inherit the meeting's sensitivity label**. A label applied outside Teams makes the file inaccessible in Teams.
- **Prevent copy and paste** and **watermarks** are not applied to Facilitator's responses or notes.

None of this makes Facilitator unusable. It means that a board meeting, an HR case or a legal review needs a different decision than a weekly project sync. A simple rule works: no AI notes in meetings that would get a confidential label, until your compliance team has accepted the gaps.

Two more facts help in privacy discussions. Microsoft states that agents in Teams don't share data with third parties and don't use your data to train the model [3]. It also notes that data from preview features can be processed outside the EU Data Boundary [3]. For EU organizations that is a reason to keep preview agents like Channel Agent out of regulated teams for now. Unit 15 covers the legal side in [the EU AI Act](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/).

### Information asymmetry

The second video describes a quieter risk: information asymmetry. The agent knows what it looked at and why it acted. The team sees only the result. When a status report says "on track," who knows which sources it used? When a meeting summary leaves out an objection, who notices?

This is why an agent's output needs visible sources and a human who signs off where it matters. Channel Agent already supports this: you can appoint reviewers who approve its status reports before they are shared [3]. Use that option for any report that goes to management.

### Third-party and custom agents

Third-party agents bring the vendor's data handling into your tenant. In the Teams admin center, each app's **Security and Compliance** tab shows certification and publisher attestation status [1]. A missing certification is not a deal breaker, but it is a question for the vendor before you allow the agent.

Custom agents carry the full engineering risk. The first video lists what a secure custom agent needs: user-scoped sign-in, shared conversation state, Purview and DLP integration, and monitoring. If your team can't show these in a review, the agent is not ready for production.

## A scoring model for each agent

Score each agent on four dimensions, 1 to 3 each. The model is our recommendation, built on the video's advice to rank agents by risk and autonomy.

| Dimension | 1 (low) | 2 (medium) | 3 (high) |
|---|---|---|---|
| Value | saves minutes per week for a few people | saves hours per week for one team | changes a process for many teams |
| Data reach | public or team-internal content | department data, internal documents | confidential, personal or regulated data |
| Autonomy | answers questions only | drafts content a human sends | acts on its own (sends, schedules, changes records) |
| Cost risk | included in existing licenses | predictable credits | autonomous runs or unlicensed users at scale |

**How to read the score:**

- **Value 1** with any risk score of 3: don't approve. The return can't carry the risk.
- **Data reach 3 or autonomy 3:** approve only with a named owner, a human checkpoint before critical actions, and a test before launch. Unit 14 shows how to place those checkpoints in [human in the loop for AI agents](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).
- **Cost risk 3:** approve with a monthly credit limit and a named person who watches consumption.
- **All dimensions 1 or 2:** approve in the normal process. Review after 90 days.

The video recommends escalation thresholds. Translate them into simple rules: for example, any agent action that sends mail outside the company, changes a CRM record or commits money needs a person to approve it.

## What leaders should ask IT to set up

Leaders don't need to click through admin centers, but they should know which controls exist. As of December 2026, these are the main ones.

### In the Teams admin center

- **Built-in Teams agents** have their own page: **Teams apps > Built-in Teams agents**. Admins choose **Edit availability** and make an agent available to everyone, to specific users or groups, or to no one [1].
- **Manage apps** lets admins allow or block any agent or app, either per user or per app [1].
- **Org-wide app settings** control Microsoft, third-party and custom apps in bulk, and settings take effect after a few hours [1].
- **App centric management** defines which users and groups can use an agent. Tenants were migrated automatically from April 2025, and the older app permission policies are deprecated [1].
- **Guests can't use agents or apps**, even when assigned [1].
- **User requests** for agents arrive in **View and manage user requests** [1].

Facilitator is allowed by default, but it is blocked if all apps are blocked for your organization [2]. The Facilitator page still points admins to **Manage apps**, app centric management or app permission policies, while the general Teams page manages built-in agents on their own page and calls permission policies deprecated [1][2]. Ask your Teams admins which method your tenant uses.

### In the Microsoft 365 admin center

The **Agents** section shows the agents in your tenant, who published and owns them, and lets admins control availability [7]. Its overview includes a card for **agents without owners**, pending requests, and metrics like active users, agents at risk and agents with exceptions [7]. Only AI Administrators and Global Administrators can assign owners or approve requests [7]. Admins can also block an agent, delete it with a 30-day restore window, and assign a new owner to ownerless Agent Builder and Copilot Studio agents [8].

### The question behind the controls

The second video's advice "Check your Copilot approval settings" still holds: find out who can create, share and approve agents. Unit 13 covers this in [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).

## The one-page business case

Put each agent proposal on one page. Use the same template every time so that the steering group can compare.

1. **Problem:** which repeated task, for whom, how often.
2. **Baseline:** hours per week today, error rate or delay today.
3. **Agent type:** built-in, Copilot agent, third-party or custom, and why the simpler types don't fit.
4. **Expected result:** target hours saved or quality gain, and how it will be measured.
5. **Costs:** licenses needed, estimated Copilot Credits per month, owner time, review time.
6. **Score:** value, data reach, autonomy, cost risk (1 to 3 each).
7. **Controls:** owner, who can use it, human checkpoints, credit limit.
8. **Exit rule:** the result after 90 days that ends the pilot.

The exit rule is most often missing. Without it, every pilot becomes a permanent agent nobody funds.

## Worked example 1: Facilitator for project meetings

A fictional engineering company with 1,200 employees has 300 Microsoft 365 Copilot licenses. The PMO runs about 40 recurring project meetings per week.

- **Problem:** minutes are written by the project lead after each meeting, about 30 minutes each, often a day late.
- **Baseline:** 40 meetings × 30 minutes = 20 hours per week.
- **Agent type:** built-in Facilitator. No build needed.
- **Costs:** no extra license for project leads who already have Copilot. Other participants can see notes and answers without a license [2]. No Copilot Credits for the built-in agent.
- **Score:** value 2, data reach 2, autonomy 1, cost risk 1. Normal approval.
- **Controls:** Facilitator made available to the PMO group only during the pilot. Rule: no Facilitator in steering committee meetings with confidential content, because notes are not collected for eDiscovery and don't inherit labels [2].
- **Exit rule:** if fewer than half of the project leads use it after 60 days, or if the minutes need heavy rework, stop.

After eight weeks, the PMO measures 12 hours per week saved and decisions available the same day. The steering group extends Facilitator to all Copilot users and keeps the confidential-meeting rule.

## Worked example 2: a policy agent in Teams for all employees

The same company's HR team wants a Copilot Studio agent in Teams that answers policy questions for all 1,200 employees and can open an HR case.

- **Problem:** about 600 policy questions per month by mail and phone, about 10 minutes each = 100 hours per month.
- **Agent type:** Copilot Studio agent published to Teams, grounded on the HR policy site, with an agent flow that opens a case.
- **Costs:** 300 users have Copilot licenses, so their internal use is not charged in credits [4]. The other 900 employees are charged. Assume 1,800 conversations per month by unlicensed users with an average of three generative answers and one agent action each: 1,800 × (3 × 2 + 5) = 19,800 credits per month. One capacity pack of 25,000 credits covers it, at $200 per month (as of December 2026) [5][6]. If the agent uses tenant graph grounding for the SharePoint site, each grounded answer adds 10 credits [4]: 1,800 × (3 × 12 + 5) = 73,800 credits, three packs. Check that setting before you budget.
- **Score:** value 3, data reach 2 (policies only, no personal data in answers), autonomy 2 (opens a case, a person handles it), cost risk 2.
- **Controls:** HR policy owner as agent owner, monthly credit report, pay-as-you-go overage so the agent doesn't stop at 125% [4], every case reviewed by HR.
- **Exit rule:** if HR tickets don't drop by at least 30% after 90 days, rebuild the knowledge base or stop.

The numbers are illustrative. What matters: credits are calculated from expected usage, and the overage decision is made before launch.

## Five tactics against agent chaos

The second video closes with five tactics. In leader language:

1. **Governance.** Decide who can create, share and approve agents. Write it down and publish it.
2. **Risk management.** Score every agent as shown above. Re-score when its knowledge, tools or audience change.
3. **Infrastructure.** Use role-based access, multifactor authentication and data loss prevention for the people and systems the agent touches. Limit each agent to the groups that need it through app centric management [1].
4. **Testing and monitoring.** Test critical agents with hostile prompts before launch. Watch the agent metrics in the Microsoft 365 admin center, such as agents at risk and agents with exceptions [7].
5. **Human approval.** Require a person to approve critical actions. Use built-in reviewer options such as Channel Agent's report approval [3].

## Your first three steps

The video's three first steps are a good start for any organization:

1. **Inventory.** Ask IT for a list of all agents in the tenant from the Microsoft 365 admin center registry [7], plus the built-in Teams agents and third-party agents allowed in the Teams admin center [1].
2. **Rank.** Score each agent on value, data reach, autonomy and cost risk. Set escalation thresholds for the high scorers.
3. **Red-team one critical agent.** Pick the agent with the highest data reach or autonomy and let a small group try to make it leak, act wrongly or give harmful answers. Fix what they find before you scale.

## Common mistakes

- **Treating all agents the same.** A built-in meeting agent and a custom agent that changes ERP records don't need the same process.
- **Counting only license costs.** Credits, owner time and review time decide whether the case holds.
- **Ignoring the 125% block.** An agent that a team depends on stops mid-conversation when capacity runs out [4].
- **Using AI notes in confidential meetings** without checking eDiscovery and labeling gaps [2].
- **Pilots without exit rules.** Agents survive because nobody decides to stop them.

## Limits and licensing (as of December 2026)

- **Facilitator:** requires a Microsoft 365 base license, a Teams license and a Microsoft Copilot license; subject to capacity; not available in instant meetings, calls or channel meetings; can't be customized [2][3].
- **Channel Agent:** public preview; one per channel; no private channels; not with Customer Key [3].
- **Preview data:** may be processed outside the EU Data Boundary [3].
- **Microsoft 365 Copilot:** $30 per user per month, billed yearly [6].
- **Copilot Credits:** packs of 25,000 per month at $200; pay-as-you-go available; rates per feature in the Copilot Studio billing table [4][5][6].
- **Publishing outside Microsoft 365** needs a standalone Copilot Studio plan [6].
- **Agent 365** is included in Microsoft 365 E7; Agent 365 licenses are needed for data collection only for third-party agents [7].
- **Release channels:** a tenant on general release can't manage agents deployed in preview channels [1].

## FAQ

### What AI agents are available in Microsoft Teams?

Microsoft ships built-in agents such as Facilitator for meetings and Channel Agent for channels [1][3]. Your organization can add Copilot agents built in Agent Builder or Copilot Studio, third-party agents from the Teams store, and custom agents built by developers.

### Do I need a Copilot license to use Facilitator in Teams?

Yes, to prompt it. Facilitator requires a Microsoft 365 base license, a Teams license and a Microsoft Copilot license. Unlicensed participants can see the notes, the prompts of others and Facilitator's answers [2].

### How much do Copilot Studio agents in Teams cost?

For employees with a Microsoft 365 Copilot license, many internal agent interactions are not charged in Copilot Credits. Other users consume credits, for example 2 credits per generative answer and 5 per agent action. Credits come in packs of 25,000 per month for $200, or pay-as-you-go (as of December 2026) [4][5][6].

### What happens when we run out of Copilot Credits?

At 125% of prepaid capacity, agents in that environment are blocked and stop responding. Users with a Microsoft 365 Copilot license might not be blocked. Environments with pay-as-you-go overage keep running [4].

### Are Teams meeting notes from Facilitator covered by eDiscovery?

Not automatically. Microsoft states that Facilitator's AI-generated notes aren't collected as cloud attachments in Purview eDiscovery, retention labels aren't supported for them, and they don't inherit the meeting's sensitivity label (as of December 2026) [2].

### How do admins block an agent in Teams?

In the Teams admin center, under **Teams apps > Manage apps**, select the agent and choose **Block**. Built-in agents are managed under **Teams apps > Built-in Teams agents** with **Edit availability** [1].

### Do agents in Teams use our data to train AI models?

Microsoft states that no agents in Teams use your data to train the model and that agents in Teams don't share data with third parties [3].

## Conclusion: approve agents like you approve hires

AI agents in Microsoft Teams are worth it when they take over a repeated task that you can measure, at a cost you calculated, with risks someone owns. Start with the built-in agents because they need no build and come with the Copilot license. Use Copilot Studio when a team process needs its own agent, and calculate the credits before launch. Keep custom agents for cases where nothing else fits.

Your next steps:

1. Ask IT for the agent inventory and the current settings for who can create, share and approve agents.
2. Score the existing agents with the four dimensions and decide on the high scorers.
3. Write a one-page business case with an exit rule for the next agent request.
4. Agree on a rule for AI notes in confidential meetings with your compliance team.

The last unit of the course, [running Copilot agents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/), turns these decisions into a daily operating routine. After that, take the final test of **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)** to earn your certificate.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Overview of agent and app management and governance in Teams admin center (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/MicrosoftTeams/manage-apps (S)
2. Set up Facilitator in Microsoft Teams for collaborative AI-generated notes (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/facilitator-teams (S)
3. Frequently asked questions about agents in Microsoft Teams. Microsoft Support. https://support.microsoft.com/en-us/topic/f7317b78-fd53-4cfe-88f0-f0a0751a4150 (S)
4. Billing rates and management, Copilot Studio (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management (S)
5. Copilot capacity packs (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/pay-as-you-go/copilot-capacity-packs (S)
6. Microsoft Copilot Studio pricing. Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio (S)
7. Agent management in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-agent-365/admin/manage-agents (S)
8. Governance and lifecycle actions for agents available in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-actions (S)
9. Reimagining how we collaborate with Microsoft Teams and AI agents (September 11, 2025, modified August 14, 2026). Microsoft Inside Track. https://microsoft.com/insidetrack/blog/reimagining-how-we-collaborate-with-microsoft-teams-and-ai-agents (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 19 "Agents in Teams: value and risk". Videos: dUTmu0gqOvs (Microsoft 365 Agents SDK, why DIY agents fail; used for the "custom last" argument and the custom agent risk checklist, no developer detail), HXS9sGRD154 (memory, permissions, tools; information asymmetry; five tactics; three first steps; used as structure).
- No pre-written source article for this course; researched on Microsoft Learn and with the English video summaries.
- Boundary: developer security for Teams agents belongs to another course and is not linked (not live yet). Day-to-day operation is unit 20, agent sprawl unit 13, human checkpoints unit 14, ROI method unit 3, coworker concept unit 11.
- Our recommendations, worded as such: four-type table, scoring model, one-page business case, confidential-meeting rule, worked examples (fictional, illustrative numbers).
- Video statements checked: the video's "check your Copilot approval settings" is still valid; its role-based access advice maps to app centric management, since app permission policies are deprecated [1]. Nothing in the summaries contradicts current docs.
- Volatile: Facilitator features and compliance gaps [2], Channel Agent preview status [3], credit rates and zero-rating conditions [4], pack price [6], Copilot price [6].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries (data/video_seo/en.json.gz) and Microsoft pages opened today.
- Verified today: Teams admin paths, built-in agents page, app centric management, deprecated permission policies, guests, release channels, Security and Compliance tab [1]; Facilitator features, licensing, unlicensed users, storage, eDiscovery, labels, default allowed [2]; Channel Agent features, limits, reviewers, no training, EU Data Boundary note [3]; credit rates, licensed-user conditions, 125% enforcement [4]; 25,000 credits per pack, monthly refill [5]; $200 per pack, $30 Copilot, pay-as-you-go, standalone plan for outside channels [6]; agent overview cards, roles, E7 and Agent 365 [7]; block, delete, assign owner [8]; Inside Track content for the competitive analysis [9].
- Word count (`wc -w`, H1 to end of conclusion): 4580.
- Internal links: course page (3x), units 3, 4, 11, 13, 14, 15, 18 (previous), 20 (next); entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Open: Facilitator page still mentions app permission policies while the Teams overview calls them deprecated [1][2]. Pay-as-you-go price per credit not stated on the opened pages, so only the pack price is given.

### Round A: fact check 2026-12-04

- Reopened today: [1], [2], [3], [6].
- Facilitator admin methods: [2] tells admins to use Teams apps > Manage apps, app centric management or app permission policies and does not mention the Built-in Teams agents page; [1] manages built-in agents on that page and calls permission policies deprecated. Sentence reworded to state both; conflict remains in Microsoft's docs.
- Added: [2] also says Loop file generation was discontinued July 31, 2026 (live notes unaffected) while still describing `.loop` storage; flagged in the memory row.
- Verified unchanged: Facilitator licensing, capacity note, unlicensed users, default allowed, eDiscovery/retention/label/watermark gaps, GA vs preview features [2]; Channel Agent preview and limits, reviewers, no training, no third parties, EU Data Boundary note, Facilitator not in instant meetings/calls/channel meetings and not customizable [3]; $200 per 25,000 credits, $30 Copilot, standalone plan for outside channels [6]; guests, release channels, Security and Compliance tab, April 2025 migration [1].
- Pay-as-you-go price per credit: not stated on [6] or on the Power Platform credits page; Microsoft licensing guide page returned an error. No rate given.
- Not reopened (fetch budget exhausted): [4], [5], [7], [8], [9].
- Word count (`wc -w`, H1 to end of conclusion): 4594.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "AI agents in Microsoft Teams" (worth it, cost, risk); keyword in H1, intro, meta description. Meta title 53, description 145 characters. Prev (unit 18) and next (unit 20) links correct; course page 3x.
- Expert: worked example 2 now shows that tenant graph grounding adds 10 credits per grounded answer [4] (73,800 credits, three packs instead of one).
- Cuts for the cap: shortened the approval-settings paragraph, removed a generic closing line in the limits section and a filler sentence before the scoring model.
- Word count (`wc -w`, H1 to end of conclusion): 4577.
