# SEO metadata

| Field | Value |
|---|---|
| Meta title | Manage Copilot Agents Day to Day: Operating Model (49 characters) |
| Meta description | How to manage Microsoft 365 Copilot agents after launch: roles, the admin center registry, credit limits, audit, analytics and a weekly routine. (144 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/ |
| Main keyword | manage Copilot agents |
| Search intent | Operational, for leaders: "Our agents are live. Who runs them, what do we check every week, how do we control cost and changes, and when do we retire an agent?" Audience: business and IT leaders, AI program leads, service owners |
| Secondary keywords | Copilot agent management, agent lifecycle management, Microsoft 365 admin center agents, Copilot Credits monitoring, Copilot Studio analytics, ownerless agents, agent operating model |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4235 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "manage Microsoft 365 Copilot agents day to day operations admin".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn "Agent management in Microsoft 365 admin center" (October 2026) | 1,500 | official overview cards, registry, roles for owner assignment | admin reference, no operating model, no cost or service view |
| Microsoft Learn "Agents admin guide for Microsoft 365" | 2,000 | end-to-end admin tasks | written for admins, not for the people who own the service |
| Microsoft Learn training module "Perform basic administrative tasks for Microsoft 365 Copilot agents" | 2,500 | step-by-step tasks | exercise format, no roles, no cost control |
| Tech Community posts on new admin capabilities | 800 to 1,500 | announcements | dated quickly, feature lists only |

**Gaps this article fills:** Microsoft explains each admin screen in its own article: agents in the Microsoft 365 admin center, credits in the Power Platform admin center, analytics in Copilot Studio, audit in Purview. Nobody puts them together into one operating model that a leader can staff and fund. This article does that: who does what, which signals to watch in which tool, how often, what to do when an agent runs out of credits or loses its owner, how to handle changes and how to retire an agent. It is written as a service management view, not as an admin click guide.

---

# Manage Copilot Agents Day to Day: An Operating Model for Leaders

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** To manage Copilot agents day to day, treat them as a service, not a project. Give every agent a named owner, watch four signals on a fixed rhythm (owners, requests, health and cost), and use the controls Microsoft already provides: the agent registry in the Microsoft 365 admin center [1], per-agent credit limits in the Power Platform admin center [4], Copilot Studio analytics [7] and Purview audit [6]. Retire agents that no longer earn their cost.

> **Key takeaways**
> - The Microsoft 365 admin center is the control tower: inventory, owners, requests and metrics such as agents at risk and agents with exceptions [1].
> - Only AI Administrators and Global Administrators can assign owners or approve agent requests (as of December 2026) [1].
> - Agent management rules can run bulk actions, such as reassigning ownerless agents or blocking ownerless agents without usage [3].
> - Per-agent monthly credit limits turn an agent off automatically when reached, but limits are not applied instantly and don't stop the agent flows it calls [4].
> - Copilot interactions with agents are recorded in Purview audit under `CopilotInteraction`, including which files the agent accessed, and are part of Audit Standard [6].
> - A good operating model fits on one page: roles, a weekly and monthly rhythm, a change process and a retirement rule.

> **About this unit:** This is unit 20 of 20, the final unit of **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm for business and IT leaders, with a final test and a certificate from M365.FM. The previous unit covers [the business case for AI agents in Teams](https://www.m365.fm/learn/course/ai-transformation-leader/agents-in-teams-business-case/).

## From launch to operation

Most agent programs plan carefully for the launch and hardly at all for the months after it. That is where they fail. Agents lose their owners when people change jobs. Knowledge sources go stale. Credit consumption grows quietly. A small change by the owner breaks an answer that a whole department relies on.

The video of this unit opens with this worry: duplicated bots, unclear owners and compliance gaps that appear without anyone noticing. Its answer is that the Microsoft 365 admin center already works as a control tower. That is true, but a control tower needs controllers, a schedule and rules. This unit gives you all three.

Three earlier units set the frame. Unit 13 explains how to keep the number of agents under control in [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/). Unit 16 explains where Copilot is governed in [control beyond the admin center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/). Unit 17 covers what to do when something breaks in [AI incident response](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/). This unit is about the normal days in between.

## What "operating an agent" means

An agent in production is a small service. Like any service, it has five recurring jobs:

| Job | Question | Main tool (as of December 2026) |
|---|---|---|
| Inventory and ownership | Which agents exist, and who is responsible for each one? | Microsoft 365 admin center, **Agents** [1] |
| Access | Who may use, share and install agents? | Microsoft 365 admin center, **Agents > Settings** [3]; Teams admin center for Teams [9] |
| Health and quality | Does the agent answer well, and do people use it? | Copilot Studio **Monitor** page [7]; admin center metrics [1] |
| Cost | How many Copilot Credits does it use, and what happens at the limit? | Power Platform admin center [4]; Copilot Credits report [5] |
| Evidence | What did the agent access and when? | Microsoft Purview audit [6] |

The table also shows the practical problem: the signals live in four tools owned by different admin teams. Someone has to bring them together. That someone is the agent operations lead described below.

## Roles: who does what

Microsoft's tools assume certain admin roles. Your operating model has to add business roles. The split below is our recommendation.

| Role | Who | Responsibilities |
|---|---|---|
| Executive sponsor | business leader who funds the agent program | approves budget and priorities, gets a quarterly report |
| Agent operations lead | one person in the AI CoE or IT service management | runs the weekly and monthly rhythm, owns the agent register, escalates |
| AI Administrator | IT admin with the AI Administrator role | approves requests, assigns owners, blocks and restores agents [1][2] |
| Power Platform admin | IT admin for Copilot Studio environments | allocates credits, sets per-agent limits, manages overage [4] |
| Agent owner | named person in the business | keeps knowledge current, reviews analytics, requests changes, answers for behavior |
| Service desk | first-line support | takes user tickets about agents, routes to the owner |
| Compliance and security | Purview and security teams | audit searches, policy reviews, incident support [6] |

Two rules make this work:

1. **Every agent has an owner who is a person, not a group.** For Agent Builder agents, owners must be individual users and groups are not supported [2]. Add a second owner where the tool allows it. You can't remove the last owner of an agent [2].
2. **Every role has a deputy.** Only AI Administrators and Global Administrators can assign owners or approve requests [1]. If your only AI Administrator is on vacation, requests pile up.

Unit 10 shows how the AI center of excellence carries these roles in [a governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/).

## The control tower: what the admin center shows

In the Microsoft 365 admin center, **Agents > Overview** is the starting point. From there, **Explore All agents > Registry** opens the full inventory, and **Requests** lists the agents users have asked to publish [1].

The overview gives four metrics for the last 30 days [1]:

| Metric | Meaning | What to do with it |
|---|---|---|
| Active users | unique users who sent a prompt and got a response from an agent | track adoption per agent over time |
| Agent run-time | total hours agents worked, from request start to completion | spot agents whose workload grows fast |
| Agents at risk | aggregated high-severity risks from Microsoft Entra, Defender and Purview | contact the owner the same week |
| Agents with exceptions | agents with errors in their conversations | ask the owner to check the agent |

Two cards matter for daily operations: **Agents without owners** and **Pending Requests for Agents** [1]. They are the first things to check each week.

Know the limits too. As of December 2026, draft agents are visible only from Copilot Studio, not from Agent Builder, Foundry or SharePoint, and analytics support only Microsoft Foundry V2 agents among Foundry agents [1]. Agent 365 licenses are required for data collection only for third-party agents [1]. Agent 365 is included in Microsoft 365 E7 [1].

### A note on the video

The video says the admin center lists agents, their connectors and who may create or publish them. That is mostly right, with two corrections as of December 2026:

- Tools such as plugins, MCP servers and connections are managed under **Agents > Tools**, separately from the agent itself, and actions on an agent don't automatically apply to them [2].
- The **Agents > Settings** page controls sharing of Agent Builder agents, user access and which agent types users can install [3]. Who can author agents in Copilot Studio is set in the Power Platform admin center through the **Copilot Author** setting with a security group [4].

## Lifecycle actions you will actually use

Admins have a defined set of actions per agent in the Microsoft 365 admin center [2]. Leaders don't run them, but they should know what is possible and what can't be undone.

| Action | What it does | Watch out |
|---|---|---|
| Block / Unblock | stops or restores use of an agent | Agent Builder and Copilot Studio agents are blocked in Copilot and other hosts; SharePoint and Foundry agents only in Copilot Chat [2] |
| Delete | soft delete with 30-day retention; ID, metadata, ownership and connections are kept [2] | restore only within 30 days |
| Permanently delete | removes the agent and its resources [2] | irreversible |
| Assign new owner | gives an ownerless or active shared Agent Builder or Copilot Studio agent a new owner [2] | the previous owner loses all access, including read rights |
| Add / remove owner | adds co-owners to Agent Builder agents [2] | last owner can't be removed |
| Install / Uninstall | deploys an agent to all users or groups, or removes it [2] | users may still need to sign in or set up connections |
| Publish / Reject | decides on requested agents for the agent store [2] | set a response time |
| Start / Stop | provisions or deallocates Azure compute for Foundry agents [2] | needs the Azure AI Owner role; affects infrastructure |

One technical trap is worth passing on to IT. If an agent's Power Platform environment has IP Firewall in active enforcement mode, admin actions from the admin center fail and are not applied to the agent. Microsoft's workaround is the Power Platform API [2]. A "blocked" agent that is not really blocked is an operations failure nobody sees unless someone checks.

### Automate the boring parts

**Agents > Settings > Agent management rules** lets admins run rules for bulk actions, for example reassign ownerless agents, block ownerless agents without usage, apply a template, or reject publish requests older than a set number of days [3]. Ask IT to set up at least two rules:

- **Block ownerless agents without usage.** This removes abandoned agents without manual review.
- **Reject old publish requests.** A request nobody answered in 30 days should be closed and resubmitted with a business case.

**Tags** help too. An organization can have up to 50 tags with descriptions [3]. Use them for operational facts: business unit, risk tier, data class, "pilot" or "production". Then filter the registry by tag in reviews.

## Cost operations: credits, limits and the 125% block

Cost is the area where operations most often surprise leaders. The previous unit explained how Copilot Credits are charged and when Microsoft 365 Copilot licensed users are not charged. Here is how to run it.

### Where to see consumption

- **Power Platform admin center:** **Licensing > Products > Copilot Studio > Summary** shows prepaid and pay-as-you-go consumption, a three-month trend and usage by environment. Each environment has a **Copilot credit consumption details** grid that lists agents with billed and non-billable credits [4]. Reports can be downloaded by environment, agent or user [4].
- **Microsoft 365 admin center:** **Reports > Usage > Microsoft Copilot > Credits** shows credits used by users without a Copilot license who interact with metered agents in Copilot Chat, per user, per agent and per billing policy [5]. Alerts flag users who consume more than 2,000 credits, and the **Alerts** card lists users above 3,000 credits in the past 30 days (preview) [5].

Data retention differs: the Power Platform reports keep daily data for the current and last two full months and monthly data for 12 months [4]. The Copilot Credits report shows a maximum of 30 days during its preview [5]. Download a monthly export if you need history.

### Limits and what happens when they are reached

Admins can allocate prepaid credits to environments and set a **monthly limit per agent** under **Manage Agents**. The page shows each agent's status as **Within limit**, **Nearing limit** or **Over limit** [4]. Admins get alerts as an agent approaches its limit, and the agent is turned off automatically when it reaches it [4].

Three caveats belong in your runbook (as of December 2026) [4][8]:

1. **Limits are not instant.** An agent may keep answering for a while after its limit. Set limits with margin.
2. **Agent limits don't stop agent flows.** Flow runs are blocked only when the whole environment has no credits.
3. **At 125% of prepaid capacity, the environment's agents are blocked** and stop answering, also in running conversations, unless overage is billed to pay-as-you-go [8].

For each environment, decide one of the overage options before go-live: draw from unallocated tenant capacity, or bill to a pay-as-you-go plan [4]. If neither is enabled, agents can stop when the allocation is used up [4].

### A cost rule that works

Our recommendation: each production agent gets a monthly limit of 130% of its expected use, its owner gets the alert, and the agent operations lead reviews any agent that hits **Nearing limit** two months in a row. Either the value grew and the limit goes up, or the agent has a design problem.

## Health and quality: is the agent still good?

Cost and ownership tell you whether an agent is under control. They don't tell you whether it is any good. For that, use Copilot Studio analytics.

The **Monitor** page in Copilot Studio shows, per agent [7]:

- **Engagement:** daily and monthly active users. Active user counts need the agent to require authentication.
- **Outcomes:** sessions marked **Resolved**, **Escalated** or **Abandoned**. A high share of escalated or abandoned sessions for a topic means the topic needs work.
- **Satisfaction:** survey scores, reactions, sentiment analysis (preview) and a comments summary (preview).
- **Quality and themes:** quality of response, theme classification and generated themes.
- **Savings and cost consumption.**

Autonomous agents with event triggers are measured from the trigger payload through the actions they run [7]. Know the time windows: monitor data is kept for up to 360 days, session details and transcripts for 28 days, and general metrics refresh within about two hours [7]. If you want to investigate a bad answer, you have four weeks.

**Agent feedback sharing** under **Agents > Settings** controls whether developers receive users' thumbs-up and thumbs-down ratings and comments [3]. Turn it on for agents you operate. Owners can't fix what they never hear about.

### Three quality signals for the monthly review

1. **Resolution rate** per agent, compared with last month.
2. **Abandoned sessions** above a threshold you set, for example 25%.
3. **Negative feedback** comments, read by the owner, with one action per month.

Unit 3 shows how to turn these numbers into an honest return measure in [is Copilot worth it](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).

## Evidence: audit for agents

When someone asks "What did this agent read, and who asked it?", the answer is in Microsoft Purview audit.

When a user interacts with Copilot or an agent, an audit record with the operation `CopilotInteraction` is created [6]. For agents, the record includes `AgentId`, `AgentName` and `AgentVersion` [6]. The `AccessedResources` property lists the files, documents and emails accessed, with their sensitivity label [6]. The record also carries flags such as `JailbreakDetected` [6]. Facilitator updates in Teams are logged as `TeamCopilotInteraction` [6].

For leaders, three points matter (as of December 2026):

- **No extra license for Microsoft agents.** Copilot Studio and Microsoft Foundry apps are included in Audit Standard if auditing is enabled [6].
- **Non-Microsoft AI apps cost extra.** Their interactions are audited through pay-as-you-go, charged per record, and kept for 180 days [6].
- **Prompts and answers are referenced, not shown in the record.** The documented example lists message IDs and flags only [6]. The prompts and responses themselves are stored in users' mailboxes, where eDiscovery finds them with the Copilot activity condition [10]. Unit 17 shows how to use this in an investigation.

Agree with compliance on two standard audit searches: all interactions with a given agent in a time window, and all interactions where an agent accessed content with a confidential label. Save them so they are ready in an incident.

## Changes and releases

An agent changes more often than most software. Owners add documents, edit instructions and connect new tools. Each change can alter answers for everyone. An operating model needs a light change process. Ours, as a recommendation:

| Change type | Examples | Process |
|---|---|---|
| Content | new policy document in the knowledge source | owner decides; note in the agent register |
| Behavior | new instructions, new topic, changed tone | owner tests with five standard questions before publishing |
| Capability | new tool, new connector, new action that writes data | re-score risk; AI Administrator approval; human checkpoint if autonomy rises |
| Audience | sharing to a larger group or the whole company | approval through the request process [1] |

Keep a short set of standard test questions per agent, with expected answers. Run them after each behavior or capability change. This is the cheapest quality assurance there is.

Capability changes deserve the most attention. An agent that only answered questions and now sends mails or updates records has moved up the autonomy scale. Unit 14 explains where to put the human checkpoint in [human in the loop for AI agents](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).

## The operating rhythm

Here is a rhythm that fits most organizations with a few dozen agents. It is our recommendation; adjust the frequency to your size.

### Weekly (30 minutes, agent operations lead)

- Check **Agents without owners** and **Pending Requests** [1]. Close or route every item.
- Check **Agents at risk** and **Agents with exceptions** [1]. Open a ticket for each new one.
- Check agents in **Nearing limit** or **Over limit** [4].

### Monthly (60 minutes, operations lead with owners of the top agents)

- Review resolution, abandonment and feedback for the ten most used agents [7].
- Review credit use per agent and per environment against budget [4][5].
- Decide on agents with no active users in 60 days: retire or relaunch.
- Review changes made in the month and any incidents.

### Quarterly (90 minutes, sponsor, CoE, IT, compliance)

- Report value, cost and risk per business area to the sponsor.
- Re-score the high-risk agents.
- Check settings: user access, sharing, agent types allowed, overage options [3][4].
- Update the standard test questions and the agent register template.

Keep the rhythm even when nothing is wrong. Operations is the habit of looking before something breaks.

## Retiring agents

Agents should end. A clear retirement rule prevents the slow pile-up of unused agents that unit 13 warns about.

**Retire an agent when** it has no active users for 60 days, when its owner leaves and nobody takes over within two weeks, when a built-in Microsoft agent now covers its job, or when its cost per resolved session is higher than the manual process.

**How to retire it:**

1. Inform users with a date and an alternative.
2. Block the agent [2].
3. After a waiting period, delete it. Soft delete keeps it restorable for 30 days [2].
4. Permanently delete only when you are sure. That step can't be undone [2].
5. Check with the Power Platform admin that credit allocations and limits for the agent are released [4].
6. Note the reason in the agent register. Patterns in retirement reasons tell you what to build differently next time.

## Worked example: the first 90 days of agent operations

A fictional logistics company with 3,000 employees has 64 agents in the registry three months after enabling Agent Builder and Copilot Studio. No one runs them.

**Week 1.** The new agent operations lead exports the registry. Findings: 11 agents without owners, 9 pending requests older than a month, 3 agents at risk, and one Copilot Studio agent for drivers that used 70% of the environment's credits.

**Weeks 2 to 4.** The AI Administrator assigns owners to 6 ownerless agents and sets an agent management rule that blocks ownerless agents without usage, which removes the other 5 [3]. Old requests are rejected with a note asking for a one-page business case. The 3 risky agents go to their owners with the risk details. The driver agent gets a monthly limit and the environment is set to bill overage to pay-as-you-go so it doesn't stop at 125% [4][8].

**Month 2.** The monthly review shows that the driver agent has a 40% abandonment rate on one topic [7]. The owner rewrites the topic and adds five test questions. Abandonment falls to 15% the next month.

**Month 3.** The quarterly review with the sponsor shows 52 active agents, 12 retired, all with owners. The top five agents cover 80% of active users. The sponsor funds the owners' time for these five and asks the CoE to focus improvement work there.

The numbers are illustrative. The pattern is common: a few agents carry most of the value, and many can go.

## Common mistakes

- **No owner budget.** Owners are named but get no time. Knowledge goes stale within months.
- **Only one AI Administrator.** Requests and ownerless agents wait during absences [1].
- **Limits without margin.** Limits are not applied instantly, and they don't stop agent flows [4].
- **No overage decision.** Agents stop at 125% of capacity in the middle of the month [8].
- **Watching usage only.** Active users say nothing about answer quality. Read resolution and feedback too [7].
- **Trusting a block without checking.** With IP Firewall in active enforcement, admin center actions fail and are not applied [2].
- **Never retiring agents.** The registry grows, and so do risk and cost.

## Limits and licensing (as of December 2026)

- Assigning owners and approving requests needs the AI Administrator or Global Administrator role [1].
- Starting or stopping Foundry agents needs the Azure AI Owner role [2].
- Soft-deleted agents can be restored for 30 days [2].
- Up to 50 agent tags per organization [3].
- User access to agents defaults to **All users** [3].
- Power Platform credit reports: daily data for the current and last two full months, monthly data for 12 months [4].
- Copilot Credits report: 7 or 30 days, preview, no automatic refresh [5].
- Copilot Studio Monitor data: up to 360 days; transcripts 28 days [7].
- Audit for Copilot Studio and Foundry apps is in Audit Standard; non-Microsoft AI apps use pay-as-you-go audit with 180 days retention [6].
- Agent 365 is included in Microsoft 365 E7; Agent 365 licenses are required for data collection only for third-party agents [1].

For governance across several tenants, see the course article on [agent governance across multiple tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/).

## FAQ

### How do I manage Copilot agents in the Microsoft 365 admin center?

Go to **Agents > Overview**, then **Explore All agents > Registry** for the full inventory. From an agent's page, admins can block, delete, restore, install, uninstall and assign owners [1][2].

### Who can approve agent requests in Microsoft 365?

Only users with the AI Administrator or Global Administrator role can approve requests and assign ownership. Other roles can monitor but not act (as of December 2026) [1].

### What happens to a Copilot agent when the owner leaves?

It appears under **Agents without owners**. An admin can assign a new owner to shared Agent Builder and Copilot Studio agents. The previous owner loses all access [1][2]. An agent management rule can do this in bulk [3].

### How do I limit Copilot Credits for a single agent?

In the Power Platform admin center, go to **Licensing > Products > Copilot Studio > Summary > Manage Agents** and set a monthly limit. Admins get alerts near the limit, and the agent turns off when it is reached. Limits are not applied instantly [4].

### Where can I see which agents use the most Copilot Credits?

In the Power Platform admin center, the **Copilot credit consumption details** grid per environment lists credits by agent, and reports can be downloaded by agent or user [4]. The Microsoft 365 admin center **Credits** report shows consumption by unlicensed users in Copilot Chat per agent [5].

### Are Copilot agent conversations audited?

Yes. Interactions create `CopilotInteraction` audit records with the agent ID, name and version and the resources accessed. Copilot Studio and Foundry apps are included in Audit Standard [6].

### How long does Copilot Studio keep agent analytics?

Monitor data is available for up to 360 days. Session details and transcripts are kept for 28 days (as of December 2026) [7].

## Conclusion: operations is where value stays

Launching agents is the easy part. Keeping them useful, affordable and safe is a daily discipline. The tools are in place: the agent registry and settings in the Microsoft 365 admin center, credit limits in the Power Platform admin center, analytics in Copilot Studio and audit in Purview. What most organizations miss is the operating model that connects them.

Your next steps:

1. Name an agent operations lead and a deputy AI Administrator.
2. Ask IT to set up two agent management rules and a tag scheme.
3. Set a monthly limit and an overage option for every production agent.
4. Start the weekly 30-minute check next week, and the monthly review next month.
5. Write down your retirement rule and apply it once.

This is the last unit of **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**. Take the final test on the course page to earn your certificate from M365.FM, and come back to the [course overview](https://www.m365.fm/learn/course/ai-transformation-leader/) when you plan the next step of your AI program.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Agent management in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-agent-365/admin/manage-agents (S)
2. Governance and lifecycle actions for agents available in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-actions (S)
3. Agent settings in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/agent-settings (S)
4. Manage Copilot Studio credits and capacity (last updated November 18, 2026). Microsoft Learn (Power Platform). https://learn.microsoft.com/power-platform/admin/manage-copilot-studio-messages-capacity (S)
5. Microsoft 365 Copilot credits report (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/activity-reports/message-consumption (S)
6. Audit logs for Copilot and AI activities (last updated August 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-copilot (S)
7. Analytics overview, Copilot Studio (no date shown). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/analytics-overview (S)
8. Billing rates and management, Copilot Studio (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management (S)
9. Overview of agent and app management and governance in Teams admin center (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/MicrosoftTeams/manage-apps (S)
10. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 20 "Running Copilot agents". Video: 9ISwI2RYaAA (admin center as control tower, Copilot Studio guardrails, monitoring, governance mistakes, playbooks). Its event announcement at the start is not mentioned.
- No pre-written source article for this course; researched on Microsoft Learn and with the English video summary.
- Boundary: credit pricing and the business case are in unit 19; agent sprawl and approval policy in unit 13; governance layers in unit 16; incidents in unit 17; human checkpoints in unit 14. This article is the operating model (roles, rhythm, cost operations, changes, retirement).
- Video statements checked: "admin center lists agents, connectors and who may create or publish" corrected: tools are under Agents > Tools [2]; Copilot Studio authoring is controlled by the Copilot Author setting in the Power Platform admin center [4]; the Agent settings page has no "who can create" setting [3].
- Our recommendations, worded as such: role table, management rules to set up, 130% limit rule, change process, rhythm, retirement rule, worked example (fictional).
- Volatile: admin center features and limits [1][2][3], credit reports [4][5], audit licensing [6], analytics retention [7].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary (data/video_seo/en.json.gz) and Microsoft pages opened today.
- Verified today: overview paths, metrics, ownerless and request cards, roles, Foundry V2 and Copilot Studio draft limits, E7 and Agent 365 [1]; action table, Tools scope, IP Firewall trap, owner rules [2]; management rules, sharing, user access default, feedback sharing, 50 tags [3]; consumption paths, reports, retention, allocation, overage options, per-agent limits, alerts, delays, flows, Copilot Author setting [4]; Credits report path, breakdowns, alerts, 30-day preview [5]; CopilotInteraction, agent properties, AccessedResources, TeamCopilotInteraction, Audit Standard, pay-as-you-go 180 days [6]; Monitor metrics, retention, refresh [7]; 125% block [8]; Teams admin center as the Teams control point [9].
- Word count (`wc -w`, H1 to end of conclusion): 4186.
- Internal links: course page (3x), units 3, 10, 13, 14, 16, 17, 19 (previous, no next unit); live article agent-governance-multi-tenant; entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Open: Copilot Credits report states two different alert thresholds (2,000 and 3,000 credits) [5], so no number is given in the text. Analytics page shows no update date [7].

### Round A: fact check 2026-12-04

- Reopened today: [2], [4], [5].
- Fixed: IP Firewall. [2] says admin center actions "fail and aren't applied" in active enforcement mode; it does not call the failure silent. Two sentences reworded.
- Resolved: Credits report thresholds. [5] says alerts appear when users use more than 2,000 credits (2,000 to 3,000 gives "a similar alert") and the Alerts card shows when users exceed 3,000 credits in the past 30 days; the text now states both. Alerts stay visible up to seven days during preview.
- Verified unchanged: action table, Foundry role, soft delete, owner rules, Tools scope [2]; summary path, consumption grid, downloads, retention, Manage Agents limits and statuses, alerts, delay, flows, overage options, Copilot Author [4]; report path, 7/30 days, 30-day preview history, manual refresh [5].
- Not reopened (fetch budget exhausted): [1], [3], [6], [7], [8], [9].
- Word count (`wc -w`, H1 to end of conclusion): 4212.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "manage Copilot agents"; keyword in H1, intro, FAQ. Meta title 49, description 144 characters. Prev link (unit 19) correct; final unit, no next link; course page 3x.
- Expert fix (reopened [1], October 23, 2026): the page says draft agents are visible only from Copilot Studio, not that the overview shows only Copilot Studio drafts. Sentence corrected.
- Expert addition: audit records reference prompts; the prompts and responses themselves sit in user mailboxes and are found in eDiscovery with the Copilot activity condition. Added source [10] (opened today) and a pointer to unit 17.
- Word count (`wc -w`, H1 to end of conclusion): 4235.
