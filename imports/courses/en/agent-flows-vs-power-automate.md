# SEO metadata

| Field | Value |
|---|---|
| Meta title | Agent Flows vs Power Automate: Cost, Limits, Choice (51 characters) |
| Meta description | Agent flows or Power Automate cloud flows? Compare Copilot Credits with Premium and Process licenses, limits, the Workflows agent and break-even math. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/` |
| Main keyword | agent flows vs Power Automate |
| Search intent | Commercial investigation and practical: "We already run Power Automate. Should our next flow, or our existing flows, be Copilot Studio agent flows instead? What does each cost, what can each do, and where does the Workflows agent fit?" Audience: Power Platform makers, solution architects and admins who own flow budgets |
| Secondary keywords | Copilot Studio agent flows licensing, convert cloud flow to agent flow, agent flow Copilot Credits cost, Power Automate Process license vs agent flows, Workflows agent vs Power Automate, Copilot Studio workflows, Power Platform requests limit Copilot Studio, agent flow premium connectors |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,164 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "agent flows vs Power Automate cloud flows licensing Copilot Credits".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Agent flows overview" (November 4, 2026) | 1,500 | official billing rules, conversion steps, the one-way warning | no comparison with Power Automate licenses, no break-even math, no Workflows agent |
| learn.microsoft.com "Agent flows FAQ" (May 27, 2026) | 700 | short answers on premium connectors, sharing, desktop flows | no cost figures, no decision help |
| dev.to "Power Automate and Copilot Studio autonomous agents: choosing the right tool" (October 2025) | 1,400 | clear split between flows and agents, example scenarios | prices from September 2025, no cost math per run, no conversion, no sharing limits, no Workflows agent |
| m365.fm blog "Copilot Studio agent flows vs Power Automate cloud flows" (own site) | varies | practical examples | blog post; this unit links to it instead of competing |

**Gaps this article fills:** No ranking page puts the four automation options of late 2026 side by side (cloud flow, agent flow, Copilot Studio workflow, Workflows agent), works out a break-even between Copilot Credits and Power Automate list prices, or lists the operational differences that bite after go-live: no co-owners or run-only users on agent flows, no desktop flows, the shared 250,000 request pool and the fact that agent spending limits don't stop agent flows. This unit does all of that with sources checked today.

---

# Agent Flows vs Power Automate: Which One Should Run Your Process?

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Use a Copilot Studio agent flow when an agent calls the flow, when volume is low to medium, or when a low-volume flow needs premium connectors and would otherwise need a Process license. Use a Power Automate cloud flow for high-volume processes, desktop flows, flows that need co-owners or run-only users, and anything already covered by Premium or Process licenses. Agent flows cost 13 Copilot Credits per 100 actions, and runs started by an agent during a Microsoft 365 Copilot licensed user's chat are not charged [1][2]. Power Automate is licensed per user (Premium) or per flow or bot (Process) [4].

> **Key takeaways**
> - Agent flows and cloud flows are both deterministic. The difference is billing, ownership and where you manage them, not how they run [1][3].
> - Agent flows are premium flows: they can use premium connectors without a Power Automate license [3].
> - At pay-as-you-go rates, one Power Automate Process license at list price buys about 115,000 agent flow actions a month (as of December 2026) [2][5][6].
> - Converting a cloud flow to an agent flow is one-way. You can't switch the billing back [1].
> - Agent flows can't be shared, get co-owners or run-only permissions, and can't call desktop flows [3].
> - Cloud flows triggered by agents draw on a tenant pool of 250,000 Power Platform requests per 24 hours. Converting them to agent flows moves them to Copilot Credits [7].
> - An automated cloud flow needs Premium only for its owner. Compare agent flows with that, not with a license for every user [10].
> - The Workflows agent in Microsoft Copilot is a Frontier tool for personal Microsoft 365 automations. It can't share workflows or use custom connectors [9].

> **About this unit:** This is unit 17 of 20 of **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It compares the places where you can build an automation in late 2026 and how each is billed. The previous unit covers [approvals with agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/). The next unit covers [autonomous agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-autonomous-agents/).

## What the two videos get right, and what changed

The first video in this unit, "Power Automate vs Agent Flows: Stop Overpaying for Licensing", explains why cloud flows can get expensive: per-user plans, premium connector rules and throttling. It then shows how agent flows bill by usage and how conversion works. Three statements need an update or a check:

- It says "message-based billing". Since September 2025 the unit is the Copilot Credit. Read every "message" in the video as a credit.
- It says agent flows include premium connectors. That is correct. Microsoft's FAQ says "Agent flows are premium flows and can use premium connectors" [3].
- It prices a run of 300 actions at roughly 39 cents. That still matches the current rate: 300 actions are 3 × 13 = 39 credits, or $0.39 at pay-as-you-go [2][6]. It leaves out the charge for the agent step that calls the flow (below).

The second video, "Workflows Agent vs Power Automate: Which One Should You Use?", tests the Workflows agent on five cases: approvals, Planner and Teams sync, incident triage, CRM updates from Outlook and IT onboarding. Its verdict holds: the Workflows agent wins on build time, Power Automate wins on branching, SLAs, audit trails and long-running processes. As of December 2026 the agent is still a Frontier feature and English only [9]. The video mentions a 100-second limit. The Microsoft support page doesn't state any run-time limit, so treat that number as the presenter's observation, not a documented limit.

## Four places to build an automation

A maker in late 2026 can build the same process in four places. They look alike in the designer. They differ in billing, governance and who can maintain them.

| | Power Automate cloud flow | Agent flow (Copilot Studio) | Workflow (Copilot Studio, Microsoft Copilot harness) | Workflows agent in Microsoft Copilot |
|---|---|---|---|---|
| Built in | Power Automate | Copilot Studio, Flows or Workflows page | Copilot Studio, Workflows page | Copilot chat, from a description |
| Behavior | Deterministic | Deterministic: "The same input always produces the same output" [1] | Defined sequence; "Results can vary when actions use AI or retrieve changing data" [8] | AI-generated workflow you review in a designer [9] |
| Connectors | Standard, premium, custom (premium needs entitlement) [4] | Microsoft 365, third-party, custom; premium allowed [1][3] | Microsoft 365, third-party, custom [8] | Small Microsoft 365 set; no custom or non-Microsoft [9] |
| Billing | Premium per user or Process per flow or bot [4][5] | 13 credits per 100 actions [2] | Copilot Studio capacity per action [8] | Not documented beyond the Frontier program [9] |
| Sharing | Co-owners, run-only users | None: no sharing, co-owners or run-only [3] | Not stated on the overview page | Workflows can't be shared [9] |
| Desktop flows | Yes, with the right license [4] | No [3] | Not stated | No |
| Status (December 2026) | GA | GA | Documented, new | Frontier |

Two rows decide most cases: billing and sharing. The rest of this unit works through both.

## Agent flows vs Power Automate licensing

### Power Automate cloud flows

Power Automate has user licenses and capacity licenses [4].

- **Power Automate Premium** is a user license. It covers cloud and desktop flows and gives 40,000 actions per user per day. The list price is $15.00 per user per month, paid yearly [4][5].
- **Power Automate Process** is a capacity license assigned to one cloud flow or one machine. It gives 250,000 actions per day per license. The list price is $150.00 per bot per month, paid yearly [4][5].
- **Power Automate Hosted Process** is "a superset of the Process license" and adds a Microsoft-hosted machine. List price $215.00 per bot per month [4][5].
- Microsoft 365 licenses "include a limited set of Power Automate capabilities", which means standard connectors only [4].

Two sentences from the license page matter most. "The premium connectors entitlement is needed to add a premium connector to a cloud flow and trigger it." And a Process license "lets it use premium and custom connectors, no matter what license the owning or triggering user has" [4].

So one premium connector in an instant flow that 20 managers trigger means 20 Premium licenses ($300 a month at list price) or one Process license for that flow ($150) [5]. All prices are list prices as of December 2026. Microsoft says its web prices are "for marketing purposes only" and may differ by agreement and region [5].

### Agent flows

Agent flows run on Copilot Studio capacity. You don't need a Power Automate license, and agent flows "aren't included entitlements in Power Automate" [3]. The rules as of December 2026 [1][2]:

- Each executed action consumes capacity: 13 Copilot Credits per 100 actions.
- A run started from a topic adds one classic answer (1 credit). A run started by generative orchestration adds one autonomous action. The rate table lists an agent action at 5 credits.
- Runs from the test chat or the flow designer cost nothing.
- Runs that start with **When an agent calls the flow** while a Microsoft 365 Copilot licensed user chats with the agent, under that user's identity, are not charged.
- Any other trigger is charged at the standard rate for every action, "including calls to agents". That covers schedules, Dataverse events, SharePoint events and runs started from a Power Automate flow, even for licensed users.

Copilot Credits come from a capacity pack ($200 per month for 25,000 credits, billed annually; unused credits don't roll over), pay-as-you-go at $0.01 per credit, or a one-year pre-purchase plan with 5% to 20% discount [6]. That makes one credit cost $0.008 in a fully used pack and $0.01 on pay-as-you-go.

### Copilot Studio workflows

Workflows on the Workflows page run on the Microsoft Copilot harness. Workflows "consume Copilot Studio capacity for each action they execute" [8]. The Microsoft 365 Copilot licensed user exemption doesn't apply to agents powered by the Microsoft Copilot harness [2]. If you build an agent-called process on that harness, plan to pay for it even when every user has a Copilot license. The Workflows page shows a "Credit usage (last 30 days)" column. Classic workflows show **N/A** there, which doesn't mean zero credits [8].

### The Workflows agent

The support page doesn't describe licensing beyond Frontier access and adding the agent from the Agent Store [9]. Don't budget a business process on it until Microsoft publishes terms.

## Break-even math you can reuse

The question "which is cheaper" has no single answer. It has a break-even point per flow. Use list prices and pay-as-you-go as the baseline [2][5][6].

**Step 1: actions per month.** Count the actions in one run (every step, including conditions and loops, counts each time it runs). Multiply by runs per month. Power Automate's own sizing rule uses the same idea: "(actions per run) × (runs per day)" [4].

**Step 2: agent flow cost.** Actions / 100 × 13 = credits. Credits × $0.01 = pay-as-you-go dollars. Add 1 or 5 credits per run if an agent starts the flow and the run isn't free under the licensed-user rule. Each trigger execution also bills as one action, including polling checks that don't start a run [2].

**Step 3: Power Automate cost.** Automated and scheduled flows need Premium only for the owner. Instant flows need Premium for every user who triggers them. A flow owned by a service principal, or invoked by many users, needs one Process license [10].

**Break-even points at list price, as of December 2026:**

| Compare with | Monthly license price | Equals credits | Equals agent flow actions per month |
|---|---|---|---|
| One Premium user | $15 | 1,500 | about 11,500 |
| One Process license | $150 | 15,000 | about 115,000 |
| One Process license, credits from a fully used pack | $150 | 18,750 | about 144,000 |

Below the break-even, the agent flow is cheaper. Above it, the license is cheaper.

### Example 1: an invoice intake flow

A flow reads invoices from a shared mailbox, writes them to Dataverse and posts a Teams message. It has 40 actions per run, runs 2,000 times a month and uses the premium Dataverse connector. A mailbox event starts it, not an agent.

- Agent flow: 40 × 2,000 = 80,000 actions = 10,400 credits = $104 a month at pay-as-you-go. In a prepaid pack it uses 42% of one pack.
- Power Automate, owned by a person: automated and scheduled flows "always run in the context of the flow owner", so "only the owner needs to have a Premium license" [10]. That is $15 a month, or nothing extra if the owner already has Premium.
- Power Automate, owned by a service principal (the usual production setup): the flow needs a Process license, $150 [10].

With a licensed human owner, the cloud flow wins clearly. With a service principal owner, the agent flow is cheaper today. If volume grows by 50%, it reaches 120,000 actions and 15,600 credits ($156), and the Process license wins. Put a review date on the decision.

### Example 2: an agent that books meeting rooms

An HR agent calls a flow with 12 actions when employees ask it to book a room. 600 employees have Microsoft 365 Copilot, 400 don't. About 3,000 bookings a month, split 60/40.

- Licensed users: 1,800 runs with **When an agent calls the flow**, not charged [2].
- Unlicensed users: 1,200 runs × 12 actions = 14,400 actions = 1,872 credits, plus 1,200 × 5 credits for the orchestrated call = 6,000 credits. Total 7,872 credits, about $79 a month at pay-as-you-go.
- As a cloud flow, the agent would consume Power Platform requests from the tenant pool and, with a premium connector, need a Process license [4][7].

Here the agent flow wins clearly, because most runs are free.

### Example 3: a high-volume sync

A sync flow with 200 actions runs 50,000 times a month: 10,000,000 actions, 1,300,000 credits, $13,000 a month at pay-as-you-go. A Process license gives 250,000 actions per day, about 7.5 million per 30 days, so the flow needs two Process licenses ($300) [4][5]. Keep it in Power Automate, and look at the flow design too: 200 actions per run often means a loop that should be a batch.

The m365.fm blog post [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/) has more scenarios, and the [Copilot Studio pricing guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-pricing-guide-credits/) explains credits in depth.

## Differences that matter after go-live

Cost is what people compare. These differences are what people regret.

### Ownership and sharing

Agent flows "can't be copied, shared, given co-owners, or given run-only permissions" [3]. A cloud flow can have co-owners, so a team can keep it alive when the maker leaves. With an agent flow, ownership sits with the agent's maker and the solution. Plan for that: keep agent flows in solutions, document the owner, and deploy them through pipelines so a new owner can take over in the target environment. Unit 19, [ALM and pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/), covers how.

### Desktop flows

"You can't call desktop flows from agent flows at this time" [3]. Any process with attended or unattended RPA stays in Power Automate. To trigger desktop flows from a cloud flow under a Process license, the connection user still needs Premium or another license with desktop flow rights [4].

### Where you see and manage the flow

The Copilot Studio **Flows** page shows only agent flows. Flows built in Power Automate don't appear there unless you convert them [3]. A converted flow is still reachable from Power Automate [1]. Admins find agent flow usage in the Power Platform admin center under **Licensing** > **Copilot Studio**, then the environment and the **Agent flow actions** line [2].

### Request limits versus credits

Cloud flows that Copilot Studio agents trigger consume Power Platform requests. The limit is "250,000 per tenant every 24 hours" on a standard subscription. It's "a single tenant-level limit" that "doesn't increase when you buy more Copilot Studio packs". Microsoft names two fixes: assign a Process license to the flow, or convert it to an agent flow [7]. If you have many agent-called cloud flows, this pool, not cost, may force the decision.

### What happens when money runs out

When an environment has no Copilot Credits left, "new agent flow runs are blocked". Runs in progress finish. Flow authors see a design-time warning, and the block resets when prepaid credits renew [2]. A Power Automate cloud flow uses Power Automate licensing and isn't subject to Copilot Studio enforcement [2].

One detail catches many teams: "Monthly limits set on an agent in **Manage Agents** don't stop the agent flows it calls" [2]. Control flow spending through the environment's credit allocation and its pay-as-you-go plan, not through agent limits.

### Error handling stays your job

Agent flows use the same designer and the same run-after, scope and retry patterns as cloud flows. Everything from unit 9, [Power Automate error handling](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/), applies. A blocked run because of missing credits is a new failure mode: add it to your alerting.

## How to convert a cloud flow to an agent flow

Microsoft's steps as of December 2026 [1]:

1. Open the cloud flow's detail page in Power Automate.
2. Make sure the flow is in a solution. If the **Solutions** tile doesn't appear, add it to a solution first.
3. Make sure the flow is in the environment that should consume Copilot Studio capacity.
4. Select **Edit**.
5. Change the flow's plan to **Copilot Studio**.
6. Select **Save** and confirm.

The environment needs Copilot Studio capacity, prepaid or pay-as-you-go [1]. "Conversion is a one-way operation. You can't reverse it because the flow's billing changes" [1]. A Power Automate flow can't be converted to the new workflow format, only to an agent flow [1].

To use a flow as an agent tool, it must be a solution flow with the **When an agent calls the flow** trigger and the **Respond to the agent** action [3]. One agent flow can serve several agents [3].

**Pre-conversion checklist:**

- [ ] Monthly actions counted from run history, not guessed.
- [ ] Break-even calculated against the license you would otherwise buy.
- [ ] No desktop flow calls.
- [ ] No co-owners or run-only users who still need access.
- [ ] Environment has a credit allocation or pay-as-you-go plan, with an alert.
- [ ] Owner documented, flow in a managed solution path.
- [ ] Sign-off that the change can't be undone.

## The Workflows agent: a personal tool, not a platform

The Workflows agent "automates Microsoft 365 tasks from plain-language descriptions" and builds a workflow you can test in a visual designer. Workflows can run on a schedule or on events and can collect input through Adaptive Cards in Teams [9]. You open Microsoft Copilot, select **Agents** and choose **Workflows Agent (Frontier)**, or add it from the Agent Store [9].

Supported actions as of December 2026 [9]:

- Built-in: Recurrence and AI actions.
- Outlook: find meeting times, get, create, send and reply to mail, save drafts, get events, create contacts.
- Teams: post an Adaptive Card or message, create a chat.
- SharePoint: add, list and delete list items.
- Planner: list my tasks.
- Approvals: create an approval, wait for the response.
- Office 365 Users, Microsoft Copilot (Prompt Copilot) and Dataverse AI Prompt.

Limits from the same page [9]: workflows can't be shared; non-Microsoft and custom connectors aren't supported; errors in existing workflows aren't fixed automatically; similar site or channel names can resolve to the wrong one; English only. Microsoft says AI-generated workflows "should be reviewed and tested before production use".

**For admins:** Workflows are stored in a special Microsoft Copilot workflows environment in the tenant's region and appear in the Power Platform admin center inventory. That environment has its own default data policy, and "tenant data policies don't affect it". Your tenant policy must still allow SharePoint, Approvals, Teams, Planner, Microsoft 365 Copilot and Outlook connectors plus AI actions for the agent to work. Access is set in the Microsoft 365 admin center under **Copilot** > **Settings** > **Agents** and **Copilot** > **Agents** [9]. Governance of environments and data policies is covered in unit 8, [governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

Use it for things like "every Friday, list my open Planner tasks and post them to my Teams chat". Don't use it for team processes, anything with an SLA, or anything that touches non-Microsoft systems.

## Decision rules

Work down the list. The first rule that fits wins.

1. **Desktop flow, RPA, or needs co-owners or run-only users:** Power Automate [3][4].
2. **High volume above the break-even, or an existing Process license with spare capacity:** Power Automate.
3. **Called by an agent, mostly by Microsoft 365 Copilot licensed users:** agent flow. Most runs are free [2].
4. **Called by an agent, and the tenant is near the 250,000 request limit:** agent flow [7].
5. **Event-driven, premium connector, low to medium volume, owned by a service principal:** agent flow, after the break-even check. With a Premium-licensed human owner, the cloud flow is usually cheaper [10].
6. **Needs AI steps that reason over files and hand off to agents, results may vary:** a Copilot Studio workflow. Budget it fully, because the licensed-user exemption doesn't apply on that harness [2][8].
7. **Personal Microsoft 365 automation, low risk, tenant allows Frontier:** Workflows agent [9].

### A refactoring plan for an existing tenant

The second video ends with "keep, move, retire". In practice:

| Bucket | Which flows | Action |
|---|---|---|
| Keep | High-volume, desktop, shared ownership, stable | Leave in Power Automate; check Process licensing |
| Move | Called by agents, approval or RFI heavy, low volume with premium connectors | Convert after the checklist; measure for one month |
| Retire | No owner, no runs in 90 days, duplicates | Turn off, then delete after a waiting period |

Start with an export of flows and run counts from the Power Platform admin center inventory. Record each decision with its cost estimate so the next review has a baseline.

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Converting all flows "to save licenses" | Conversion is one-way, high-volume flows cost more as agent flows [1] | Convert flow by flow after a break-even check |
| Assuming Microsoft 365 Copilot makes every agent flow free | Only agent-called runs in a licensed user's chat are free [2] | Price schedules and event triggers at full rate |
| Relying on agent spending limits | They don't stop agent flows [2] | Set environment allocations and pay-as-you-go alerts |
| Building a team process in the Workflows agent | Can't be shared, Frontier, English only [9] | Use an agent flow or cloud flow |
| Converting a flow with co-owners | Agent flows have no co-owners [3] | Move ownership to a solution and pipeline first |
| Budgeting in "messages" from older videos | The unit is Copilot Credits | Recalculate with the rate table [2] |
| Ignoring the request pool | Agent-called cloud flows share 250,000 requests per day [7] | Monitor, then convert or license |

## Limits and licensing as of December 2026

- **Rates:** 13 Copilot Credits per 100 agent flow actions; 1 credit classic answer; 5 credits agent action [2].
- **Prices:** $200 per pack of 25,000 credits per month (annual), $0.01 per credit pay-as-you-go [6]. Power Automate Premium $15, Process $150, Hosted Process $215 per month, list prices paid yearly [5].
- **Power Automate action limits:** 40,000 per Premium user per day; 250,000 per Process license per day [4].
- **Tenant request pool:** 250,000 Power Platform requests per 24 hours for cloud flows that agents trigger [7].
- **Agent flow restrictions:** no sharing or co-owners, no desktop flows; available in GCC and GCC High [3].
- **Enforcement:** new agent flow runs blocked when an environment has no credits [2].
- **Workflows agent:** Frontier, English only, no sharing, no custom connectors [9].

Prices and limits change often. Check the sources before you sign a budget.

## FAQ

### Are agent flows cheaper than Power Automate?

For low and medium volume, usually yes. At pay-as-you-go, one Process license at list price equals about 115,000 agent flow actions a month. Runs started by an agent in a Microsoft 365 Copilot licensed user's chat cost nothing [2][5][6].

### Do agent flows need a Power Automate license?

No. They are billed in Copilot Studio by usage and are not part of Power Automate entitlements [3].

### Can agent flows use premium connectors?

Yes. Microsoft calls them premium flows that can use premium connectors [3].

### Can I convert an agent flow back to a cloud flow?

No. Conversion is one-way because the billing changes [1].

### Can I share an agent flow or add a co-owner?

No. Agent flows can't be shared, copied, given co-owners or run-only permissions [3].

### What is the difference between the Workflows agent and Power Automate?

The Workflows agent builds personal Microsoft 365 workflows from a description, in the Frontier program. Power Automate is a full automation platform with sharing, custom connectors, desktop flows and ALM [9][4].

### Does a Microsoft 365 Copilot license cover agent flows?

Only runs that start with **When an agent calls the flow** while a licensed user chats under their own identity. Scheduled, event and autonomous runs are charged [2].

## Conclusion and next steps

Agent flows and Power Automate cloud flows run the same way. Choose between them by billing, ownership and volume. Agent flows win when agents call them and most users have Microsoft 365 Copilot. Power Automate wins for high volume, desktop flows and shared ownership. The Workflows agent is useful for personal tasks, not for business processes.

**Do this next:**

1. Export your 20 busiest flows with actions per run and runs per month.
2. Calculate the break-even for each against the license you would buy.
3. Check which cloud flows agents call, and how close you are to the 250,000 request pool.
4. Convert one candidate, measure one month, then decide on the rest.
5. Set an environment credit allocation and a pay-as-you-go alert before any conversion.

The next unit, [autonomous agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-autonomous-agents/), shows when an agent should act on its own instead of a flow, and what that costs. To revisit earlier units, see [request for information actions](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/) or the full list on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

Related glossary entries: [Agent flows](https://www.m365.fm/entity/agent-flows/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [Power Automate Process license](https://www.m365.fm/entity/power-automate-process-license/) and [Workflows agent](https://www.m365.fm/entity/workflows-agent/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
2. Copilot Credits billing rates and management. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
3. Agent flows FAQ (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs (S)
4. Types of Power Automate licenses (last updated September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S)
5. Power Automate pricing (list prices, paid yearly; no date shown). Microsoft. https://www.microsoft.com/power-platform/products/power-automate/pricing (S)
6. Microsoft Copilot Studio licensing guidance (capacity pack, pay-as-you-go, pre-purchase plan; no date shown). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)
7. Quotas and limits, Copilot Studio (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas (S)
8. Workflows overview, Microsoft Copilot harness (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-za/microsoft-copilot-studio/workflows-experience/flows-overview (S)
9. Get started with Workflows in Microsoft Copilot. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-workflows-in-microsoft-365-copilot (S)
10. Power Automate licensing FAQ. Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs (S)

Competitor page read for the competitive analysis (not cited in the article): dev.to/holgerimbery "Power Automate and Copilot Studio autonomous agents: choosing the right tool for your automation" (S).

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 17 "Agent flows or Power Automate?". Videos: _eB7FTUh-N4 (Power Automate vs Agent Flows, licensing and cost), eHZda1_o1ds (Workflows Agent vs Power Automate).
- Video flags: "message-based billing" is now Copilot Credits; "premium connectors included" confirmed by the flows FAQ [3] (the course guide had marked it unconfirmed); "about 39 cents for 300 actions" matches 13 credits per 100 actions at $0.01 [2][6]; Workflows agent "100-second limit" not documented on [9].
- Boundaries: approvals (unit 16) and RFI (unit 15) are only linked. Autonomous triggers, credentials and guardrails are left to unit 18. ALM details to unit 19.
- Our calculations, not from a source: break-even table, examples 1 to 3 (illustrative volumes). "Autonomous action" in [1] is priced with the "agent action" rate (5 credits) of [2]; Microsoft uses both names, flagged for the fact check.
- Volatile: all prices [5][6] (no date on either page), rate table [2], Workflows agent Frontier status and access (the support page says early access starts with certain Microsoft 365 plans in the US in English) [9], Microsoft Copilot harness billing [8].
- [2] did not show a last-updated date in the extract read today.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 17 section of `copilot-studio-guide.md` and the English video summaries of _eB7FTUh-N4 and eHZda1_o1ds in `data/video_seo/en.json.gz`.
- 9 sources opened today (6 Microsoft Learn, 2 microsoft.com, 1 Microsoft Support) plus 1 competitor page. New compared to the guide: flows FAQ [3] and Power Automate pricing [5].
- Internal links checked in repo data: course page (3x), units 8, 9, 15, 16 (previous), 18 (next), 19 from `artikel-slugs.txt`; blog keys `copilot-studio-agent-flows-vs-power-automate-cloud-flows`, `copilot-studio-pricing-guide-credits` in `data/sidebar_related.json`; entities agent-flows, copilot-credits, power-automate-process-license, workflows-agent, mirko-peters in `data/entities.json`.
- Word count (`wc -w`, H1 to end of conclusion): 4,017.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [1] to [9] today. Confirmed: 13 credits per 100 agent flow actions, 1/5 credit rates, licensed-user rule for "When an agent calls the flow", autonomous runs charged, Manage Agents limits don't stop agent flows, admin path, flows FAQ quotes (premium, no sharing, no desktop flows, GCC), conversion steps and one-way warning, Power Automate list prices ($15, $150, $215) and action limits, 250,000 request pool and its two fixes, credit pack and pay-as-you-go prices, Workflows agent Frontier status, actions and limits.
- Fixed: the Workflows quote on [8] was not verbatim (now quoted as on the page). Added from [2]: each agent flow trigger execution bills as one action, including failed polling evaluations; cloud flows "aren't subject to Copilot Studio enforcement".
- Note: the Workflows agent page [9] says both that the tenant DLP policy must include the listed connectors and that tenant data policies don't affect the Workflows environment; the article reports both. "Autonomous action" in [1] still has no row of its own in [2]; pricing it at the 5-credit agent action rate remains our reading.

### Round B: critic/SEO/expert 2026-12-04

- Expert fix: example 1 assumed an automated flow needs a Process license. The Power Automate licensing FAQ [10] (opened today) says automated and scheduled flows run on the owner's license, so only the owner needs Premium; a Process license is needed for service principal owners or flows invoked by many users. Example 1, break-even step 3 and a key takeaway updated; source [10] added.
- Fixed a misleading sentence: Power Automate flows don't appear on the Copilot Studio Flows page unless converted.
- SEO: H2 "How each option is licensed" renamed "Agent flows vs Power Automate licensing" (keyword). Meta title 51, description 150 characters; short answer before the first H2 answers the intent; FAQ 7; course page 3x; prev (unit 16) and next (unit 18) links correct.

