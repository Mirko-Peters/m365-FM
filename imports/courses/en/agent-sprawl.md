# SEO metadata

| Field | Value |
|---|---|
| Meta title | Agent Sprawl: How Leaders Stop It with Agent 365 (2026) (55 characters) |
| Meta description | What agent sprawl costs, how Agent 365 and Copilot Studio governance keep agents useful, and a 90-day plan with owners, tiers, metrics and retirement. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/` |
| Main keyword | agent sprawl |
| Search intent | Strategic and practical: "Our people build more and more Copilot agents. How do we stop agent sprawl without killing innovation, what does Agent 365 do, and what should leaders decide?" Audience: business and IT leaders, AI program owners, CIOs, heads of governance |
| Secondary keywords | stop agent sprawl, Microsoft Agent 365, agent lifecycle management, Copilot Studio governance, agent inventory, ownerless agents, agent registry, AI agent governance model, agent sprawl metrics |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4599 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "agent sprawl Microsoft Copilot Studio governance how to stop". The first page mixes Microsoft material with vendor blogs. Several vendor pages could not be opened from our research environment, so the gap analysis for them is based on titles and snippets only.

| Page | Type | Strengths | Gaps |
|---|---|---|---|
| microsoft.com Inside Track "Governing AI agents at scale: Lessons from our journey at Microsoft" (May 21, 2026) | Microsoft's own IT experience | real policy matrix by build tool, lifecycle tied to attestation, four compliance metrics | long, written before Agent 365 was generally available, no licensing or budget view |
| learn.microsoft.com "Implement a zoned governance strategy" (Copilot Studio guidance) | official guidance | three zones with controls | admin view, no decision rights, no metrics for leaders |
| hub.rencore.com governance guide on Copilot Studio sprawl | vendor guide | sprawl symptoms and inventory | tool-centered, sells a product |
| avepoint.com "AI Agent Sprawl: Why IT Teams Can't Ignore It" | vendor blog | visibility argument | IT-only angle, little on business value or retirement |

**Gaps this article fills:** No ranking page gives leaders one decision path: what agent sprawl costs, which Microsoft inventory shows what (Microsoft 365 admin center, Agent 365, Power Platform inventory, Microsoft Entra), what Agent 365 costs as of December 2026, how to tier agents by risk, who decides what, how to retire agents, and which metrics belong on a leadership dashboard. Admin-level agent settings, multi-tenant baselines and runtime checkpoints are covered in other articles and only linked here.

---

# Agent Sprawl: How Leaders Stop It Without Stopping Innovation

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Agent sprawl is the state where an organization has more AI agents than it can name, own, measure or retire. You stop it with three things, in this order: one inventory that every builder tool reports into, a tiered governance model that matches review effort to what an agent can reach and do, and a lifecycle in which every agent has a human owner and an end date. As of December 2026, Microsoft Agent 365 gives you the registry, Agent Map, block and cost view, licensed per user at $15 standalone or inside Microsoft 365 E7 [1][2]. The tool does not decide who may build, publish or retire. Leaders do.

> **Key takeaways**
> - Sprawl is a management failure, not a tool failure. Agents are easy to build and easy to forget, and they keep running after their builder moves on.
> - Agent 365 does not build agents. It is where agents are seen, governed, secured and blocked after they are built in Copilot Studio, Agent Builder, SharePoint or Microsoft Foundry [1].
> - Agent 365 is licensed per user. "A single Agent 365 license covers all agents associated with that user; agents themselves are not licensed" [2].
> - Microsoft's own IT tiers agents by build tool and reach: knowledge-only agents get light governance, agents that write data or take action need reviews [3].
> - Every agent needs a named human. Microsoft Entra calls this person the sponsor and can hand sponsorship to the manager when the sponsor leaves [6].
> - Measure governance like a product: agents in compliance, time to remediation, cost per agent and agents retired, not just agents built.

> **About this unit:** This is unit 13 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains how to stop agent sprawl with Agent 365 and a governance model that keeps Copilot Studio agents useful. The previous unit covers [leading the coworker transition](https://www.m365.fm/learn/course/ai-transformation-leader/ai-change-management/). The next unit covers [runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/).

## What agent sprawl is and why it lands on the leader's desk

An agent is software that works for a person instead of only answering questions. It follows instructions, uses the knowledge it is allowed to read, and calls tools to send an email, update a record or open a file. The first video in this unit, "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company", makes the point with three ordinary examples: an agent that drafts replies in a shared mailbox, one that routes support tickets with a summary, and one that answers vacation questions from the employee handbook. None feels risky, which is why they spread.

The video's core story is simple. Someone builds an agent to summarize sales calls, uses it for a month and changes jobs. The agent stays published, still connected to the same customer data, still posting summaries to a channel nobody reads. Nobody made a bad decision on purpose. The agent outlived the person who understood it.

**[Agent sprawl](https://www.m365.fm/entity/agent-sprawl/)** is what you get when that story repeats a few hundred times. Microsoft's IT organization names the same tension in its own guidance: if you "set agent builders free without the proper guardrails, you risk data overexposure, agent sprawl, and security vulnerabilities", but being too restrictive "stifles individual imagination, workflow reinvention, and innovation" [3].

Sprawl becomes a leadership topic for four reasons:

1. **Money.** Agents in Copilot Studio consume Copilot Credits. Agent 365 shows consumption "broken down by user, group, agent, and service" [1]. Without an owner, nobody asks whether an agent is worth its credits.
2. **Exposure.** An agent can say anything its sources contain. An orphaned agent with access to customer or HR data is an open door with no doorkeeper.
3. **Trust.** When employees find five agents that answer the same question differently, they stop using all of them. That hurts the business case from [unit 3](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).
4. **Accountability.** Regulators, works councils and auditors ask who is responsible for an automated decision. "The builder left" is not an answer.

## Why your old app governance does not cover agents

The second video, "Copilot Studio Agents Fail Because of the Governance Model Behind Them", opens with a Friday afternoon scene. An HR employee builds a helpful agent, connects it to the HR SharePoint site, shares it with everyone and goes home. On Monday, someone asks it about salary bands, and it answers. Not because it was hacked, but because nobody told it not to.

The video's argument is that the platform did exactly what it was designed to do. The failure sits in the governance model. For years, Power Platform governance assumed apps and flows: a person clicks a button, a flow runs, and you can read the flow to know its reach. Licenses decided who could build, environments decided where things lived, a Center of Excellence watched what became popular, and data policies drew lines between connectors.

Agents break that assumption. The builder describes a purpose, and the model chooses the route at run time: which source to read, which tool to call, what to say. The route can differ for every user and every question. So the governance question changes:

| Old question (apps and flows) | New question (agents) |
|---|---|
| Who built it? | What can it reach, and what will it say? |
| Is the app approved? | Which knowledge, identity, connectors and channels does it use? |
| Review once before release | Exposure starts at publishing and keeps changing |
| The user acts, the app executes | The agent decides the path, possibly without a user present |

Microsoft's Power Platform team makes the same point to CIOs: "Begin by considering agents as digital labor. Assign them trackable identities, define their roles and permissions, and continuously monitor their behaviour and performance" [7]. The same post adds that "low-code lessons apply directly to agents": a Center of Excellence, data policies, managed environments and role-based access still work, but they need updating for new behaviors [7].

The practical conclusion for leaders: do not start with a feature list. Start with a boundary. What lies within each agent's reach, and who answers for it?

## Five signs you already have agent sprawl

Use this table in your next steering meeting.

| Symptom | What it costs | Where to check |
|---|---|---|
| Nobody can say how many agents exist | No basis for risk or budget decisions | Microsoft 365 admin center agent registry; Power Platform inventory [4][10] |
| Agents without an owner | Exposure without accountability | **Agents without owners** view in the Microsoft 365 admin center [10] |
| Several agents do the same job | Wasted build time, mixed answers, lower adoption | Registry export, grouped by data source and purpose |
| Agents shared with "everyone" by default | Data exposure, especially HR, finance, legal | Sharing settings and Managed Environment sharing limits [5][9] |
| Copilot Credit spend nobody can explain | Budget overruns and surprise invoices | Agent 365 cost management by agent [1] |

If three or more apply, you need an inventory and owners before more rules.

## Agent 365 in one page

The first video calls Agent 365 the "control room" for agents, "a reception area rather than a workshop." It does not create agents; Copilot Studio, Agent Builder, SharePoint and Microsoft Foundry do. Agent 365 covers approval, monitoring, management and retirement.

As of December 2026: "Microsoft Agent 365 is the observability platform for AI. It gives you one view of the agents in your organization, including agents from Microsoft and from other companies" [1]. It rests on four pillars: management, governance, security and business value [1].

| Capability | What Microsoft says it does [1] | Why a leader cares |
|---|---|---|
| Registry | Lists the agents in your organization with owner, usage and risks | One answer to "how many agents do we have?" |
| Governance | "Make sure every agent has an owner, only the access it needs, and a record of what it does"; approve agents before publishing; policy templates for new agents | Turns your rules into defaults |
| Agent Map | "Shows your agents on a visual map, grouped by the platform you built them on" | Shows where agents pile up |
| Block | "If an agent looks risky, you can block it right away while your security team investigates" | A fast stop without deleting evidence |
| Cost management | Copilot Credits "broken down by user, group, agent, and service", with spending limits for groups and users | Links spend to owners and outcomes |
| Security | Microsoft Entra for access, Microsoft Purview against oversharing and leaks, Microsoft Defender for threats | Uses the security stack you already run |

### What Agent 365 costs (as of December 2026)

- Agent 365 "is generally available for the Commercial segment on a per user basis" [1].
- List price: $15 per user per month standalone, or included in Microsoft 365 E7 at a list price of $99 per user per month [2].
- "A single Agent 365 license covers all agents associated with that user; agents themselves are not licensed" [2].
- "At least one user must be licensed with a qualifying Microsoft Agent 365 license to enable Agent 365", and Microsoft says it "works best when using Microsoft E5 as a pre-requisite" [1].

Agent 365 licenses are needed for data collection on third-party agents, not first-party agents [10]. Your agreement price may differ. A registry without owners and rules is just a longer list.

### The other inventories you already own

Agent 365 is not the only place agents show up. Leaders should know which view answers which question, because each one has blind spots.

| Inventory | What it covers | Who can see it |
|---|---|---|
| Microsoft 365 admin center, **Agents** | Agents published, shared or installed in Microsoft 365, with overview views for pending requests, agents at risk, agents without owners and agents with exceptions [10] | AI Administrator or Global Administrator act; other roles monitor [10] |
| Power Platform inventory | "All agents you create in Copilot Studio" and in Agent Builder, plus agent flows, cloud flows, apps and connectors; changes appear "within 15 minutes"; CSV export [4] | Global, Power Platform, Dynamics 365 admins and Global Reader see all; AI Administrator and AI Reader see agents, agentic apps, agent flows and environments only [4] |
| Microsoft Entra agent identities | Agents with their own identity, their sponsors, access packages and lifecycle [6] | Identity admins; sponsors and owners in My Account and My Access [6] |

The Power Platform inventory is useful for a sprawl review because it also helps you "find resources owned by departing users to allow seamless ownership transfers" and "find which apps, flows, and agents use a given connector" [4]. That is the data you need before you retire or merge agents.

## A tiered governance model that keeps agents useful

One rule set for all agents fails in both directions. Either it is too loose for the agent that updates customer records, or it is too strict for the personal agent that summarizes a team site. Microsoft's IT organization solved this with a risk matrix by build tool and capability [3].

| Build tool | What people build | Governance at Microsoft Digital [3] |
|---|---|---|
| SharePoint agent builder | Knowledge-only agents over one site | "No review needed"; reactive take-down only |
| Agent Builder in Microsoft 365 Copilot | Knowledge-only agents, preapproved connectors | "No review necessary"; individual use and sharing by link |
| Copilot Studio | Task and custom agents with connectors | Personal developer environment: sharing with up to 10 people; catalog publishing needs reviews for security, privacy, accessibility, responsible AI and a maker stack review |
| Microsoft Foundry and Agent Toolkit | Professional agents with API actions | Same reviews as enterprise software |

The rule behind the table is easy to explain to a board: "simple agents that can only read and present data tend to be low risk", while "for agents that have capabilities like writing data, taking action, or creating items, more reviews are necessary" [3].

Microsoft's Copilot Studio guidance turns this into three zones, which this article calls Tier 1 to 3 [11]:

- **Zone 1, citizen development:** Agent Builder and SharePoint agents, only Microsoft 365 and Power Platform connectors, agents run in the user's context, sharing "disabled and scoped to just maker use."
- **Zone 2, partnered development:** IT-approved makers in Copilot Studio, admin-approved environments, ALM pipelines and "IT-admin approval to publish agents."
- **Zone 3, professional development:** pro developers with Copilot Studio or Microsoft Foundry, standard ALM and the strongest controls.

### The four levers behind the tiers

Your admins will set the details. As a leader, you approve four levers:

1. **Who may build in each zone.** Licenses and security groups decide this.
2. **How far an agent may be shared.** Managed Environments let admins switch off sharing with security groups and "limit number of viewers who can access each agent" [5]. Rules apply when someone tries to share; existing access stays until the agent is brought back into compliance, and "only unsharing is allowed" until then [5].
3. **Which connectors may be combined.** Data policies sort connectors into Business, Non-business and Blocked groups, and connectors in different groups cannot share data [8].
4. **Who approves publishing.** Agent 365 supports approval before publishing [1]. Decide which tiers need it.

Detailed admin settings for agent access, sharing and ownerless agents are covered in the m365.fm administration course. If you run several tenants, see [multi-tenant Copilot governance](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/), which applies the same standard across tenant boundaries.

## The agent lifecycle: from idea to retirement

Most organizations govern the birth of an agent and forget the rest. Microsoft's IT team calls lifecycles "one of our most crucial tools" against sprawl [3]. It uses two models side by side [3]:

- **User-based lifecycle:** agents owned by individual employees are treated "like any other user app" and deleted when the employee leaves.
- **Attestation-based lifecycle:** agents owned by teams have "a lifecycle that's defined by the tenant and tied to attestation", the internal software lifecycle "and accountability confirmations."

Microsoft's result: this "helps us combat sprawl by eliminating agents that no longer serve a purpose" [3].

Here is a lifecycle you can adopt:

| Stage | Question | Gate | Owner of the decision |
|---|---|---|---|
| 1. Intake | Does an agent for this already exist? | Search the registry before building | Builder plus AI Center of Excellence |
| 2. Build | Which tier and zone? | Environment and connectors fit the tier | Builder |
| 3. Publish | Is the reach acceptable? | Tier 1: none. Tier 2 and 3: review before publishing | Agent governance lead |
| 4. Operate | Is it used and safe? | Monthly usage, cost and risk check | Business owner |
| 5. Recertify | Do we still need it? | Owner confirms purpose, data and audience every 6 or 12 months | Business owner |
| 6. Retire | What happens to its data and users? | Block, then delete after a grace period | Business owner with IT |

### Owners and sponsors

Every agent needs a human who answers for it. In Microsoft Entra, agents with their own identity get a **sponsor**: "human users accountable for making decisions about its lifecycle and access" [6]. Two features matter for sprawl:

- "If the sponsor is leaving the organization, sponsorship of the agent identities can be automatically transferred to their manager" [6].
- When an access package with an expiry date is about to end, the sponsor is notified and can request an extension or "allow the access package assignment to expire" [6]. That turns access into something that ends by default.

In the Microsoft 365 admin center, two rules handle agents whose creator left: one reassigns ownerless Agent Builder agents to the former owner's manager, and one blocks ownerless agents nobody uses [9]. Agents built in other tools still need manual review in the **Agents without owners** view [10].

For automations, Power Automate already has a built-in form of retirement: a cloud flow "that isn't triggered within a 90 day period might be turned off", and owners are notified 30 days before [12]. Flows owned by users with premium or capacity licenses are not subject to this [12]. Do not rely on it as your policy, but it shows the principle: unused automation should stop by default.

### Retirement is a business decision

Retiring an agent feels like losing work, so make it routine: announce it where the agent lives, block it first (Agent 365 can block right away [1], and a block keeps the record for audit), point users to the replacement, delete after a grace period such as 30 days, and record the reason. "Duplicate", "no usage" and "owner left" tell you where your intake process leaks.

## Decision rights: who decides what

Sprawl grows in the gap between "IT owns the platform" and "the business owns the use case." Write the decision rights down. Microsoft's internal guidance recommends a cross-disciplinary agent Center of Excellence and to "right-size oversight based on risk" [3]. The Power Platform team adds three supervision roles: reviewers check AI output, monitors track agent actions, and protectors "adjust or restrict AI and agent actions and permissions" [7].

| Decision | Responsible | Accountable | Consulted |
|---|---|---|---|
| Which tools and zones exist | IT platform team | CIO or AI program owner | Security, data protection, works council |
| Who may build in Zone 2 | AI Center of Excellence | Business unit head | IT |
| Publish a Tier 2 or 3 agent | Agent governance lead | Business owner of the agent | Security, privacy, legal |
| Agent budget in Copilot Credits | Finance partner | Business unit head | IT |
| Block an agent | Security operations | CISO | Business owner |
| Retire an agent | Business owner | Business unit head | IT, users |

Two rules make this work: the business owner answers for value and content, IT for the platform; and security may block without asking, but only the business owner may retire. How the AI Center of Excellence itself is set up is covered in [unit 10](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/).

## Metrics for the leadership dashboard

"Number of agents" is a vanity metric. A rising count can mean success or sprawl. Microsoft's IT team tracks four governance metrics [3]:

- **Enablement velocity:** how fast a new agent gets through the process.
- **Renewal velocity:** how fast owners recertify.
- **Agents in compliance:** share of agents that meet the current policy.
- **Time to remediation of noncompliance:** how fast a problem is fixed.

Microsoft expects new agents to be compliant "within the first 14 days" and notes that agents "tend to drop out of compliance" when new metrics, policies or timeframes are introduced [3]. Plan for that when you change rules.

Add four business metrics:

| Metric | Source | Healthy direction |
|---|---|---|
| Active agents with an owner (%) | Registry, owner field | Close to 100% |
| Copilot Credits per active agent | Agent 365 cost management [1] | Stable or falling for mature agents |
| Duplicate agents merged per quarter | Registry review | Rising at first, then falling |
| Agents retired per quarter | Lifecycle log | Never zero |

The Power Platform team puts it bluntly: "governance without visibility is just guesswork" [7]. It also warns to look beyond usage and budget and ask "what outcomes are agents actually driving?" [7]. Tie each Tier 2 and Tier 3 agent to one business outcome at intake, so recertification has something to check.

## Worked example: 640 agents and no answers

*Illustrative numbers, not from a source.*

A logistics company with 5,000 employees rolled out Microsoft 365 Copilot and Copilot Studio a year ago. The CIO asks a simple question before the budget round: how many agents do we have, and are they worth it? Nobody can answer.

**Week 1 to 2: inventory.** The platform team exports the Microsoft 365 admin center registry and the Power Platform inventory [4][10]. Result: 640 agents. 410 are personal Agent Builder agents. 190 are Copilot Studio agents in the default environment. 40 are in managed environments. 85 have no active owner.

**Week 3 to 4: triage.** The team sorts agents by reach and capability:

| Group | Count | Action |
|---|---|---|
| Personal knowledge agents, in use | 330 | Leave alone; Tier 1 |
| Personal agents, no use in 90 days | 80 | Notify owners, block, delete after 30 days |
| Copilot Studio agents shared org-wide | 60 | Review reach; move to a managed environment or reduce sharing |
| Agents with write actions | 25 | Assign business owner, Tier 3 review |
| Ownerless agents | 85 | Reassign or block |
| Duplicates (for example 7 IT help desk agents) | 30 | Merge into one supported agent |

**Week 5 to 8: rules.** Leadership approves three tiers, a sharing limit in Zone 2 environments [5], approval before publishing for Tier 2 and 3 agents [1], and annual recertification.

**After 90 days:** 470 agents remain. Every one has an owner. Seven help desk agents became one, and its usage went up because people knew which one to trust. Copilot Credit spend per agent became visible, and two high-cost agents with low usage were retired.

The lesson: the first big gain came from owners and duplicates, not from new technology.

## A 90-day plan to stop agent sprawl

- **Days 1 to 30, see:** merge all inventories [4][10], assign an owner to every agent with write actions or org-wide sharing, turn on the ownerless agent rules [9], and decide whether and for whom you need Agent 365 [1][2].
- **Days 31 to 60, decide:** approve tiers and zones [3][11], set sharing limits [5] and connector data policies [8], publish the decision-rights table, and add the intake question "Does this agent already exist?"
- **Days 61 to 90, run:** start monthly reviews with the four governance metrics [3], retire the first batch of unused and duplicate agents, and report owners, spend per agent, retirements and time to remediation to leadership.

## Common mistakes

1. **Banning agents to stop sprawl.** People build elsewhere, with tools you cannot see. The first video points to shadow AI on laptops and consumer tools as the other half of the problem.
2. **Treating agents like apps.** Reviewing the build once misses that exposure starts when the agent is published.
3. **One rule set for every agent.** It blocks harmless personal agents and under-protects agents that write data.
4. **Counting agents as success.** Count outcomes and retirements too.
5. **Owners on paper.** An owner who never recertifies is not an owner. Tie ownership to a recurring check.
6. **Buying Agent 365 and calling it done.** The tool shows agents. It does not decide who may build, publish or retire.

## Limits and licensing as of December 2026

- **Agent 365:** generally available for the Commercial segment, per user [1]. List price $15 per user per month standalone or included in Microsoft 365 E7 at $99 per user per month [2]. Agents are not licensed; one user license covers all agents associated with that user [2].
- **Third-party agents:** Agent 365 licenses are needed for data collection on third-party agents [10].
- **Power Platform inventory:** role-based visibility; AI Administrator and AI Reader see only AI-related resources [4].
- **Sharing limits:** apply to Managed Environments and are enforced when users share; they can take up to an hour to take effect [5].
- **Microsoft Entra Agent ID:** sponsors, access packages and Conditional Access for agent identities have their own license requirements; check the Entra licensing page before you plan [6].
- **Power Automate:** flows without trigger activity for 90 days might be turned off unless owned by premium or capacity licensed users [12].
- **Copilot Studio direction:** Microsoft now calls workflows "the new automation experience in Copilot Studio" while agent flows remain in the classic experience [13]. Expect governance screens to keep moving.

## FAQ

### What is agent sprawl?

Agent sprawl is the uncontrolled growth of AI agents that nobody fully tracks. Agents pile up across teams and tools without clear owners, purpose or end date. The result is duplicate work, unclear costs and data exposure from agents that outlived their builders.

### How do I stop agent sprawl in Microsoft 365?

Start with one inventory from the Microsoft 365 admin center and the Power Platform inventory [4][10]. Give every agent a human owner. Tier agents by what they can reach and do [3]. Add approval before publishing for higher tiers, recertify owners regularly and retire unused agents.

### What does Microsoft Agent 365 do?

Agent 365 is Microsoft's observability platform for agents. It gives one view of agents from Microsoft and other companies, with a registry, Agent Map, a fast block and Copilot Credit cost management [1]. It does not build agents.

### How much does Agent 365 cost?

As of December 2026, the list price is $15 per user per month standalone. It is also included in Microsoft 365 E7, which lists at $99 per user per month [2]. It is licensed per user; agents themselves are not licensed [2].

### Do we need Agent 365 to govern Copilot Studio agents?

Not to start. The Microsoft 365 admin center, Power Platform inventory, Managed Environments and data policies already give you inventory, sharing limits and connector rules [4][5][8][10]. Agent 365 adds a unified registry, risk and activity views, third-party agent data and cost management [1][10].

### Who should own an AI agent?

A business owner who answers for its value and content, not only the person who built it. For agents with their own Microsoft Entra identity, that person is the sponsor, and sponsorship can move to the manager automatically when the sponsor leaves [6].

## Conclusion and next steps

Agent sprawl is not proof that your people are careless. It is proof that building agents is easy and that nobody designed what happens after publishing. The fix is mostly managerial: one inventory, owners for every agent, tiers that match review effort to risk, and a lifecycle that ends. Agent 365 makes this visible and gives you a fast block and a cost view. It cannot decide your rules for you.

Your next steps:

1. Ask your platform team for a merged agent inventory this month.
2. Approve tiers, zones and decision rights in your AI steering group.
3. Put four governance metrics and four business metrics on the leadership dashboard.
4. Retire your first batch of unused and duplicate agents within 90 days.

The next unit, [runaway agents and human checkpoints](https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/), moves from "which agents do we have" to "how do we stop a running agent from drifting." For the bigger governance picture, see [unit 16 on control beyond the admin center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/) and [unit 20 on running Copilot agents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/). Back to the [AI Transformation Leader course](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in its published source file.

1. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
2. Licensing FAQ: Microsoft Agent 365 (list prices for Agent 365 standalone and Microsoft 365 E7; no date shown). Microsoft Licensing. https://www.microsoft.com/licensing/faqs/122 (S)
3. Fleck, A.: Governing AI agents at scale: Lessons from our journey at Microsoft (May 21, 2026). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/governing-ai-agents-at-scale-lessons-from-our-journey-at-microsoft/ (S)
4. Power Platform inventory (ms.date November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory (S, read from Microsoft's published source file of the page)
5. Limit sharing (Managed Environments; ms.date March 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-sharing-limits (S, read from Microsoft's published source file of the page)
6. Governing agent identities and access (ms.date November 16, 2026). Microsoft Learn (Microsoft Entra ID Governance). https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview (S, read from Microsoft's published source file of the page)
7. Rowbotham, J.: Evolving Power Platform Governance for AI Agents (July 31, 2025). Microsoft Power Platform Blog. https://www.microsoft.com/en-us/power-platform/blog/2025/07/31/evolving-power-platform-governance-for-ai-agents/ (S)
8. Manage data policies (ms.date April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss (S, read from Microsoft's published source file of the page)
9. Agent settings in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-settings (S)
10. Agent management in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn (Agent 365). https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-agents (S)
11. Implement a zoned governance strategy (Copilot Studio guidance; last updated January 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/microsoft-Copilot-studio/guidance/sec-gov-phase2 (S)
12. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, read from Microsoft's published source file of the page)
13. Introducing request for information in Copilot Studio agent flows (Microsoft Copilot Blog; banner on agent flows and workflows). https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/introducing-request-for-information-in-copilot-studio-agent-flows/ (S)

Competitor pages for the competitive analysis (titles and snippets from web search; hub.rencore.com and avepoint.com could not be opened from the research environment).

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 13 "Stopping agent sprawl". Videos: oGyQASHkpko "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company" (no English summary in repo; German transcript used: definition of an agent, sales-summary agent that outlives its builder, shadow AI on laptops, Agent 365 as "control room" and "reception area rather than a workshop", observe/govern/secure), lNc4Oo--B_I "Copilot Studio Agents Fail Because of the Governance Model Behind Them" (no English summary in repo; German transcript used: Friday HR agent shared with everyone, apps vs actors, "what can it reach and what will it say"). The second video contains a sponsor segment for a migration tool; not mentioned. No outdated statements found in the parts used; Agent 365 pricing in video 1 matches [2].
- Boundaries: admin settings for agent access and sharing are in the Copilot course; multi-tenant baselines in `agent-governance-multi-tenant` (linked); runtime checkpoints and kill switches in unit 14; incident handling in unit 17; daily operations in unit 20; Center of Excellence setup in unit 10.
- Our recommendations, not from a source: symptom table, lifecycle table, decision-rights table, business metrics, 90-day plan, worked example (illustrative numbers).
- The meta title and title use "agent sprawl" as main keyword. The video title in the H1 area is not repeated as a heading.
- Source [13] is cited only for the "workflows are the new automation experience" banner in the limits section.
- Volatile: Agent 365 pricing and licensing [1][2]; Copilot Studio agent flows vs workflows; admin center views [9][10].

## Review log

### Round 1: draft 2026-12-04

- No source article for this course; researched from Microsoft Learn, Microsoft Inside Track, Microsoft licensing FAQ and Power Platform blog, plus German transcripts of both unit videos.
- WebFetch budget (shared) was exhausted after two Learn pages; four Learn pages were read from Microsoft's published Markdown source files instead (marked in sources). Two Learn pages [9][10] could not be reopened and are marked (V); [11] was reopened later in the session: facts taken from the verified m365.fm articles `control-copilot-agents-risks` and `agent-governance-multi-tenant`, both checked on 2026-12-04. Recheck before publishing.
- Internal links checked in repo data: course page (3x), units 3, 10, 12, 14, 16, 20 (artikel-slugs.txt); live article agent-governance-multi-tenant (task brief); entities agent-sprawl, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4598.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened [9] Agent settings (last updated October 23, 2026): reassign rule applies only to Agent Builder agents, plus a custom rule to block ownerless agents without usage; matches the article. Marked (S).
- Reopened [10] Agent management (last updated October 23, 2026): four overview cards and third-party data collection licensing confirmed; inventory row corrected: only AI Administrator or Global Administrator can approve requests or assign owners, other roles can only monitor. Marked (S).
- Rechecked [2]: $15 standalone, E7 $99, one license covers all agents of a user. Consistent with units 14 to 16.
- Word count (`wc -w`, H1 to end of conclusion): 4599.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent; meta title 55 and description 150 characters (annotation corrected); keyword in H1, intro and three H2s; 6 FAQs; course page 2x; prev (unit 12) and next (unit 14) links correct.
- Expert fix: "Tier 1 to 3" was used in the lifecycle, decision rights and worked example without a definition; now tied to the three zones. Cut one filler sentence to stay under the cap.
- Word count (`wc -w`, H1 to end of conclusion): 4599.
