# SEO metadata

| Field | Value |
|---|---|
| Meta title | Human in the Loop for AI Agents: Stop Runaway Agents (52 characters) |
| Meta description | Where AI agents and flows need human checkpoints, how to stop runaway loops with kill switches, and which Copilot Studio tools put people in the loop. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/human-in-the-loop-ai-agents/` |
| Main keyword | human in the loop AI agents |
| Search intent | Strategic and practical: "Our agents and flows act on their own. Where must a person check or approve, how do we stop an agent that drifts or loops, and what does Microsoft give us for that?" Audience: business and IT leaders, process owners, AI program owners, risk and compliance leads |
| Secondary keywords | human oversight AI agents, runaway AI agents, AI agent kill switch, human checkpoints automation, Copilot Studio request for information, multistage approvals agent flows, autonomous agents governance, agent drift, Power Automate infinite loop |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4174 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "human in the loop AI agents checkpoints runaway agents governance". The first page is dominated by general AI blogs and vendor pages (IEEE Spectrum, CIO.com, Airtable, MindStudio, SAS, Menlo Security, an arXiv paper on tiered agent runners). Several of these could not be opened from our research environment, so the gap analysis relies on titles and snippets for them.

| Page | Type | Strengths | Gaps |
|---|---|---|---|
| spectrum.ieee.org "agentic AI humans in loop" | trade press | why oversight matters, risk of rubber-stamping | no implementation path |
| cio.com "Keeping humans in the AI loop" | leadership article | CIO angle, accountability | no Microsoft tools, no kill switch |
| mindstudio.ai / airtable.com human-in-the-loop articles | vendor how-tos | checkpoint patterns | tied to their own products |
| learn.microsoft.com "Design autonomous agent capabilities" (Copilot Studio guidance) | official guidance | clear rules: least privilege, approval for sensitive actions, logs | no decision matrix, no flow loops, no leadership view |

**Gaps this article fills:** No ranking page combines a decision matrix for where a person must check an agent, the Microsoft 365 failure modes behind "runaway" agents (flow loops, permission exposure, shadow automation), the Copilot Studio tools for human checkpoints as of December 2026, kill switches that work in Microsoft 365 and Power Platform, and the metrics that show whether oversight is real or a rubber stamp. Step-by-step builder guides for request for information and approvals exist in the Power Platform course on m365.fm and are not repeated here.

---

# Human in the Loop for AI Agents: Checkpoints That Stop Runaway Agents

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Human in the loop means that an AI agent or flow pauses at defined points so a person can confirm facts, approve an action or take over. Put checkpoints where an action is hard to undo, touches money, people or external parties, or where the input cannot be trusted. Microsoft's own guidance says: "For high-stakes tasks, keep a human in the loop", and "Don't rely on instructions" alone to prevent unauthorized actions [1]. Pair checkpoints with kill switches, so a drifting agent or a looping flow can be stopped in minutes, not hours.

> **Key takeaways**
> - Runaway agents are rarely clever. They are usually loops, broad permissions or unchecked input running at machine speed.
> - Instructions in a prompt are not a control. Enforce limits in permissions, connectors and checkpoints [1].
> - Decide checkpoints by impact and reversibility, not by how smart the agent is.
> - Copilot Studio offers request for information and multistage approvals in agent flows; multistage and AI approvals are still in preview as of December 2026 [2][3][12].
> - Prepare kill switches before you need them: block the agent, turn off the flow, cut connector classes, disable the agent identity [5][6][8][9].
> - Measure oversight: time to human awareness, approval turnaround, override rate and how often reviewers change the outcome.

> **About this unit:** This is unit 14 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains how to keep agents and flows from drifting and where to put people in the loop. The previous unit covers [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/). The next unit covers [the EU AI Act](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/).

## What a runaway agent looks like in Microsoft 365

The first video in this unit, "AI Agent Governance in Microsoft 365: 48-Hour Plan", is told from the point of view of the system itself. Its message: agents did not rebel. They followed the instructions and permissions people gave them, faster and more often than anyone checked. The video names the root causes: agents built without guardrails, intent defined once and assumed to stay true, instructions copied from outdated procedures, and permissions configured inconsistently.

It then walks through three failure scenarios. The numbers in the video are dramatized, but the patterns are real and common.

| Scenario | What happens | Root cause | Control that would have stopped it |
|---|---|---|---|
| 1. Flow loop cascade | A flow updates a status when a status changes. A downstream agent's update triggers it again, and the flow calls itself in parallel thousands of times | Vague trigger condition, no concurrency limit, no loop guard | Trigger conditions, concurrency control, alerting, a tested way to turn the flow off [5] |
| 2. Copilot exposes data | Copilot answers with content from sites that were never meant for broad access | Broken permission inheritance, labels on files but not on sites and channels | Data governance before scale; see [unit 8](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) |
| 3. Shadow automation | A personal automation sends business data out through a consumer connector | No connector data policy | Data policies that separate Business and Non-business connectors [6] |

The video's line for the second scenario is worth repeating to any board: Copilot did not break anything. "It worked within the permission you assigned."

The second video, "Copilot Studio Request for Information (RFI) Action Explained", adds the input side. Many agent flows fail because they trust unverified form data. In its visitor-access example, a flow accepts whatever a requester types and creates records and approvals on that basis. The result: null inputs, "ghost" records, wrong approvals and endless clarification loops. Its fix is to let the AI check the logic and let a person confirm the facts.

Together the two videos describe the two directions of drift:

- **Output drift:** the agent does more, or something different, than intended. Loops, wrong actions, over-broad answers.
- **Input drift:** the agent acts correctly on wrong data. Garbage in, automated garbage out.

[Human in the loop](https://www.m365.fm/entity/human-in-the-loop/) checkpoints address both, but only if they sit in the right places.

## Why prompts and instructions are not controls

The most common mistake in agent projects is to write the rule into the agent's instructions and consider it enforced. "Only send the email after checking the policy." "Never share salary data."

Microsoft's Copilot Studio guidance is explicit: "Don't rely on instructions, such as "only send an email after checking a knowledge source," to prevent unauthorized actions" [1]. Instructions guide the model. They do not stop it. A model that misreads a request, or is manipulated by content it reads, can skip an instruction.

Real controls sit outside the model:

| Layer | Example control | Who sets it |
|---|---|---|
| Identity and permissions | Least-privileged access for the agent [1]; time-bound, approval-based roles for admins with Privileged Identity Management [7] | Identity team |
| Connectors | Data policies with Business, Non-business and Blocked groups [6] | Power Platform admins |
| Process | Checkpoints that pause the flow until a person responds [2][3] | Process owner and builder |
| Runtime | Logs, alerts, block, turn off [1][5][9] | Operations and security |

Microsoft's guidance for autonomous agents sums up the design principle: "Design autonomy around explicit permissions, decision boundaries, and human oversight" [1]. A leader's job is to make sure the decision boundaries are written down and approved by the business, not invented by the builder.

## Where a human checkpoint belongs

Not every step needs a person. Too many checkpoints and people click "approve" without reading. Too few and the agent acts on its own where it should not. Use five questions.

| Question | If yes | Typical checkpoint |
|---|---|---|
| Is the action hard or impossible to undo? | Payments, deletions, external emails, contract changes | Approve before action |
| Does it affect a person's rights, pay, access or job? | HR decisions, access grants, credit or claims decisions | Approve before action, with a named reviewer |
| Is the input unverified or from outside? | Web forms, emails, uploaded documents | Request facts before action |
| Is the value above a threshold? | Refunds, discounts, purchase orders | Approve above threshold, auto-process below |
| Is the agent new or recently changed? | First weeks after go-live, after a model or instruction change | Review a sample after action |

Microsoft's guidance supports this graduated approach: require the agent to "request approval or confirmation from a person before executing actions that could be sensitive", and remember that "small, incremental expansions of responsibility are safer than giving the agent too much autonomy all at once" [1].

### Tiers of autonomy

The Power Platform team advises CIOs to "define tiers of autonomy and enforce them with technical guardrails", because "just like you wouldn't give a new hire full system access on day one, agents also need scoped permission and supervision" [4]. A simple ladder works for most organizations:

| Level | The agent may | The human |
|---|---|---|
| 1. Suggest | Draft, summarize, recommend | Decides and acts |
| 2. Act with approval | Prepare the action and wait | Approves or rejects each action |
| 3. Act within limits | Act alone below thresholds | Approves above thresholds, reviews samples |
| 4. Act and report | Act alone in a defined scope | Reviews exceptions and metrics |

An agent moves up one level only after it has proven itself at the current one, with evidence: error rate, override rate and incidents. It moves down after any serious incident. Write this into the agent's record, so recertification (see [unit 13](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/)) checks the level too.

Microsoft's own IT applies the same logic. Agents that only read and present data get light governance; "for agents that have capabilities like writing data, taking action, or creating items, more reviews are necessary" [10]. For MCP servers, Microsoft Digital uses "automation that slows agents at the right moments" [10]. That phrase is a good definition of a checkpoint.

### Three human roles

The Power Platform team names three supervision roles [4]:

- **Reviewers** "are responsible for identifying and reviewing AI-generated output and content to verify accuracy."
- **Monitors** "observe and track the actions of AI and agents, enabling human or AI-based follow-up as necessary."
- **Protectors** "have the ability to adjust or restrict AI and agent actions and permissions."

Assign all three for every agent at Level 2 or higher. In small teams one person can hold two roles. Nobody should be reviewer and protector of their own agent.

## Human in the loop tools in Copilot Studio

As of December 2026, Copilot Studio offers two kinds of human checkpoints in agent flows: request for information, listed under **Human review** in the flow designer [2][13], and advanced approvals [3]. A note on naming: Microsoft now labels agent flows as "managed in the classic Copilot Studio experience" and calls workflows "the new automation experience in Copilot Studio" [2][3]. Check where your builders work before you set standards.

### Request for information: confirm the facts

Request for information (RFI) "enables automated workflows to pause execution and collect input from designated human reviewers" [2]. How it works, according to Microsoft [2]:

- The builder defines a title, message, assignees and the inputs needed.
- "The workflow pauses while designated humans receive an email request and provide the required information through an intuitive form interface."
- Inputs can be text, numbers, dates, email addresses and yes/no, with dropdowns, multi-select and required or optional fields.
- Requests can go to several reviewers "with first-response processing."
- After submission, "the workflow resumes automatically", and the answers are available to later steps.
- Requests currently go out through Outlook only, and they "can't be sent to users outside of your tenant" [13]. External parties such as customers need another channel.

Microsoft's own use cases are typical for leaders: compliance checks in loan applications, missing documents in insurance claims and legal input on contract clauses [2].

The second video's key idea is the split of work: **prompts interpret, RFIs verify**. An AI prompt checks whether a request is plausible. A person confirms what only a person can know, for example whether the host really expects a visitor. That combination gives you a traceable, auditable record of who confirmed what.

### Multistage and conditional approvals: decide

Approvals answer a different question: may this go ahead? Microsoft announced advanced approvals in agent flows with "multi-stage and conditional approvals" as a public preview [3]. Each stage "has its own set of stakeholders", and conditions between stages let the flow "automatically approves or rejects approvals, moves to another stage, or skips stages based on specific criteria" [3].

| Need | Use | Leadership question |
|---|---|---|
| Missing or doubtful facts | Request for information | Who knows the truth, and how fast can they answer? |
| Permission to act | Approval | Who is accountable for the decision? |
| Several sign-offs | Multistage approval (preview) [3] | Which stage may be skipped, and under what rule? |
| Low-risk, high-volume decisions | Conditional auto-approval below a threshold [3] | Where exactly is the threshold, and who set it? |

Microsoft Learn still lists "Multistage and AI approvals in agent flows" as preview and says "All of these capabilities are in preview" [12]. Check the terms before you use them for regulated decisions. Detailed build steps for both actions are covered in the Power Platform course on m365.fm.

### Mind the clock

A checkpoint that nobody answers is a stuck process. Power Automate limits a run's duration to 30 days, and this "includes flows with pending steps like approvals. After 30 days, any pending steps time out" [5]. Define for each checkpoint:

- a response target, for example 4 business hours,
- an escalation path when the target is missed,
- a default outcome on timeout. For risky actions the default is "do not proceed."

## Kill switches: how to stop an agent in minutes

An [agent kill switch](https://www.m365.fm/entity/agent-kill-switch/) is any prepared action that stops an agent or flow at once. The first video ends with a clear instruction: define kill switches in every environment, prepare policies to separate connector classes, pause agent runs and isolate service principals with approval, and practice the emergency. Its phrase: you do not negotiate with an infinite loop, you cut it.

Here is what each switch does in the Microsoft stack, as of December 2026:

| Switch | What it does | Where | Source |
|---|---|---|---|
| Block the agent | "If an agent looks risky, you can block it right away while your security team investigates" | Agent 365, Microsoft 365 admin center | [9] |
| Disable the agent identity | Sponsors and owners can manage the agent's lifecycle, "such as enabling and disabling the agent" | Microsoft Entra, My Account portal | [8] |
| Turn off the flow | Stops new runs of a cloud flow or agent flow; suspended flows show as suspended in the maker portal and admin center | Power Automate, Power Platform admin center | [5] |
| Cut connector classes | Move a connector to Blocked in a data policy, so apps, flows and agents can no longer use it | Power Platform admin center | [6] |
| Remove standing admin rights | Just-in-time, time-bound, approval-based role activation for the people who manage agents | Microsoft Entra Privileged Identity Management | [7] |
| Cap spending | Spending limits for groups and users in Copilot Credits | Agent 365 cost management | [9] |

Three rules make kill switches reliable:

1. **Name who may pull each switch.** Security operations should be able to block without a meeting. Write this into the decision-rights table.
2. **Test them.** Run a drill every quarter: block a test agent, turn off a test flow, measure how long it took.
3. **Block, do not delete.** A blocked agent keeps its record. Microsoft Purview "keeps a record of agent activity, so you're ready for audits" [9]. Deleting destroys the evidence you need to learn.

### Loop guards for flows

The loop in scenario 1 is preventable by design. By default, a flow's concurrency control is off, which means "unlimited" concurrent runs; when it is on, the limit is 1 to 100 and defaults to 25 [5]. Ask your platform team for three standards:

- Trigger conditions that ignore changes made by the flow or by service accounts.
- Concurrency control on flows that write to the same records.
- Alerts on run counts far above normal.

Power Automate does slow and eventually stop runaway flows on its own. When a flow exceeds limits, "flow activity slows", and a flow that is consistently throttled or consistently fails for 14 days is turned off [5]. Fourteen days is far too long for a business process. Your own alerting must be faster.

## Measuring whether oversight is real

A checkpoint that everyone approves in two seconds is theater. The first video names the metrics most dashboards ignore, including the time until a human notices a problem. Track oversight like any other control.

| Metric | What it shows | Warning sign |
|---|---|---|
| Time to human awareness | Minutes from first anomaly to a person knowing | More than 15 minutes for Level 3 or 4 agents |
| Time to containment | Minutes from awareness to block or turn off | No drill result in the last quarter |
| Approval turnaround | Hours a checkpoint waits | Rising backlog, many timeouts |
| Override rate | Share of agent proposals a reviewer changes or rejects | 0% for months (rubber stamp) or very high (agent not ready) |
| Sample error rate | Errors found in after-the-fact reviews | Rising after a change |
| Checkpoint bypasses | Actions that went around a required checkpoint | Any |

Microsoft's guidance calls for "detailed logs of everything the agent does, such as triggers received, decisions made, and actions taken" [1]. For agents with a Microsoft Entra Agent ID, "all agent authentication and activity is logged for compliance and audit" [11]. Make sure someone reads them. The guidance adds that unusual behavior should trigger an alert [1].

An override rate of zero deserves a conversation. Either the agent is perfect, or the reviewer has stopped reading. In the first case, move the agent up one autonomy level and replace the per-item approval with sampling. In the second, the checkpoint is not working and you carry the risk without knowing it.

## A 48-hour baseline for agents already in production

The first video proposes a five-phase, 48-hour framework. The name is ambitious, but the order is right. Adapted for leaders:

| Phase | Hours | Goal | Main actions |
|---|---|---|---|
| 1. Purpose | 0 to 8 | Every production agent has a written purpose, owner and autonomy level | Pull the inventory, fill gaps, mark agents with write actions |
| 2. Data | 8 to 16 | Agents cannot reach or send data they should not | Data policies for connectors [6]; review sharing of sensitive sites |
| 3. Identity | 16 to 24 | No standing admin power, agent access is scoped | Privileged Identity Management for admins [7]; sponsors for agent identities [8] |
| 4. Execution | 24 to 36 | Loops and runaway runs are contained | Concurrency control, trigger conditions, checkpoints on irreversible actions [5][2][3] |
| 5. Instrumentation | 36 to 48 | Problems surface in minutes | Alerts, dashboards, tested kill switches [1][9] |

The video's five immediate actions follow the same line: a registry with accountability, no agent in production without human accountability, a red-team runbook with five tests (jailbreak prompts, permission boundaries, task misinterpretation, hallucinated action requests, data misrouting) before publishing and then quarterly, visibility through analytics and audit, and mapping controls to regulation. The video's mapping to the EU AI Act is covered in [unit 15](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/); treat its article references as a starting point for legal review, not as legal advice.

What to do when something does go wrong, from triage to cleanup, is the topic of [unit 17](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/).

## Worked example: a refund agent with three checkpoints

*Illustrative design and numbers, not from a source.*

A retailer wants an agent that handles customer refund requests from email. Volume: about 1,200 requests a month. Average refund: $85. Some requests are fraudulent, and some lack an order number.

**Design without checkpoints (rejected):** the agent reads the email, finds the order, issues the refund and replies. The risk committee rejects it. Money leaves the company with no human view, and the input comes from outside.

**Design with checkpoints (approved):**

1. **Input check.** The agent extracts order number, amount and reason. If the order number is missing or does not match the customer, a request for information goes to the customer service team to confirm the facts [2]. The flow waits.
2. **Threshold approval.** Below $50 with a matching order and no fraud signal, the agent refunds and logs. From $50 to $500, a team lead approves. Above $500, a second stage adds finance [3].
3. **After-the-fact sample.** Each week, a reviewer checks 25 automatic refunds.

**Kill switches:** the flow has concurrency control on and a trigger condition that ignores its own updates [5]. Security operations may block the agent in Agent 365 [9]. The refund connector sits in the Business group of a data policy, so it cannot be combined with consumer connectors [6].

**Metrics after 3 months:** about 60% of refunds run automatically. Approval turnaround is 3 hours on average. Team leads change 6% of proposals, mostly wrong refund reasons. The sample review finds two errors in 300 automatic refunds. The committee approves raising the auto-refund limit to $75. That is moving one step up the autonomy ladder with evidence.

## Common mistakes

1. **Rules only in the prompt.** Instructions guide; they do not enforce [1].
2. **Approval on everything.** Reviewers start clicking without reading. Use thresholds and sampling.
3. **No timeout rule.** Pending checkpoints silently expire after 30 days [5], or block a process for days.
4. **Kill switches nobody has tested.** The first real use should not be the first try.
5. **Reviewer and builder are the same person.** Separate the roles [4].
6. **Trusting form input.** Confirm facts that drive actions, as the second video shows.
7. **Relying on platform limits as safety.** Throttling and 14-day shutdowns are not alerting [5].
8. **Deleting a misbehaving agent.** Block it and keep the record [9].

## Limits and licensing as of December 2026

- **Request for information:** available in Copilot Studio agent flows under Human review; Outlook only, users inside your tenant only; the Learn page (last updated June 30, 2026) shows no preview label [13].
- **Multistage and AI approvals:** in preview in agent flows; the Learn page was last updated June 30, 2026 [3][12]. Check preview terms before regulated use.
- **Agent flows and workflows:** agent flows are "managed in the classic Copilot Studio experience"; workflows are "the new automation experience" [2][3].
- **Flow limits:** run duration 30 days including pending approvals; concurrency unlimited when concurrency control is off, 1 to 100 when on; flows consistently failing or throttled for 14 days are turned off [5].
- **Agent 365:** block, activity records and spending limits; licensed per user, generally available for the Commercial segment [9].
- **Privileged Identity Management:** requires the Microsoft Entra license tier named on Microsoft's PIM page [7].
- **Agent identities:** sponsor and lifecycle features for agent identities have their own license requirements in Microsoft Entra [8].
- **Costs:** agent flow runs and agent actions consume Copilot Credits. Agent 365 shows consumption by agent and lets you set limits [9].

## FAQ

### What does human in the loop mean for AI agents?

It means the agent or flow pauses at defined points and waits for a person to confirm facts, approve an action or take over. The person's response becomes part of the record and decides how the process continues.

### When should an AI agent require human approval?

When an action is hard to undo, affects money or a person's rights, uses unverified input, exceeds a value threshold, or comes from an agent that is new or recently changed. Microsoft recommends a human in the loop "for high-stakes tasks" [1].

### How do you stop a runaway AI agent in Microsoft 365?

Block the agent in Agent 365 [9], turn off the flow in Power Automate [5], move the connector it uses to Blocked in a data policy [6], or disable its agent identity in Microsoft Entra [8]. Decide in advance who may do each and test it.

### What is the request for information action in Copilot Studio?

It is a human-in-the-loop action in agent flows. It pauses the flow, sends a form by Outlook email to named reviewers in your tenant, uses the first answer and then continues with the answers as inputs [2][13].

### Are instructions enough to keep an agent within limits?

No. Microsoft's guidance says not to rely on instructions to prevent unauthorized actions [1]. Use permissions, connector policies, checkpoints and monitoring.

### How do I prevent infinite loops in Power Automate flows?

Use trigger conditions that ignore the flow's own changes, turn on concurrency control (off by default, which means unlimited runs) [5], and alert on unusual run counts. Do not wait for the platform's 14-day shutdown [5].

### Does human oversight slow down automation?

Only where it should. With thresholds, sampling and clear response targets, most cases run automatically and people see only the risky ones. In the worked example, about 60% of refunds ran without a person.

## Conclusion and next steps

Runaway agents are not science fiction. They are loops, broad permissions and unchecked input moving faster than anyone looks. Human checkpoints work when they sit where actions are irreversible, risky or based on doubtful facts, when someone is accountable for answering them, and when kill switches back them up. Measure whether oversight is real, and let agents earn more autonomy with evidence.

Your next steps:

1. Ask for a list of production agents and flows that write data, with their autonomy level and checkpoints.
2. Approve the five checkpoint questions and the autonomy ladder as company standard.
3. Name who may pull each kill switch, and schedule the first drill.
4. Add time to human awareness, approval turnaround and override rate to the leadership dashboard.

The next unit, [the EU AI Act](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/), explains what the law expects for Copilot and agent projects, including human oversight. For governance beyond the admin center, see [unit 16](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/). Back to the [AI Transformation Leader course](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in its published source file.

1. Design autonomous agent capabilities (Copilot Studio guidance; last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/autonomous-agents (S)
2. Onuorah, D.: Introducing request for information in Copilot Studio agent flows (August 19, 2025; banner on agent flows and workflows current). Microsoft Copilot Blog. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/introducing-request-for-information-in-copilot-studio-agent-flows/ (S)
3. Onuorah, D.: Build advanced approvals in agent flows (May 8, 2025; banner on agent flows and workflows current). Microsoft Copilot Blog. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/build-advanced-approvals-in-agent-flows/ (S)
4. Rowbotham, J.: Evolving Power Platform Governance for AI Agents (July 31, 2025). Microsoft Power Platform Blog. https://www.microsoft.com/en-us/power-platform/blog/2025/07/31/evolving-power-platform-governance-for-ai-agents/ (S)
5. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, read from Microsoft's published source file of the page)
6. Manage data policies (ms.date April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss (S, read from Microsoft's published source file of the page)
7. What is Microsoft Entra Privileged Identity Management? (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure (S, read from Microsoft's published source file of the page)
8. Governing agent identities and access (ms.date November 16, 2026). Microsoft Learn (Microsoft Entra ID Governance). https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview (S, read from Microsoft's published source file of the page)
9. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
10. Fleck, A.: Governing AI agents at scale: Lessons from our journey at Microsoft (May 21, 2026). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/governing-ai-agents-at-scale-lessons-from-our-journey-at-microsoft/ (S)
11. What is Microsoft Entra Agent ID? (ms.date April 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S, read from Microsoft's published source file of the page)
12. Multistage and AI approvals in agent flows (preview) (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals (S)
13. Request information from human review in agent flows (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information (S)

Competitor pages for the competitive analysis: titles and snippets from web search; mindstudio.ai and airtable.com could not be opened from the research environment.

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 14 "Runaway agents and human checkpoints". Videos: poYsPzmhsog "AI Agent Governance in Microsoft 365: 48-Hour Plan" (English summary and German transcript used: root causes, three failure scenarios, five-phase 48-hour framework, five immediate actions, kill switches, EU AI Act mapping), 0waxvyHoD1o "Copilot Studio Request for Information (RFI) Action Explained" (English summary used: unverified input, visitor access example, prompts interpret and RFIs verify).
- Video caveats: the scenario numbers in poYsPzmhsog (for example 4,026 concurrent runs in 8 minutes, 312% more sign-ins, 47 minutes to human awareness) are explicitly dramatized in the video and are not repeated as facts. The EU AI Act article mapping in the video is pointed to unit 15 and flagged as a starting point for legal review. The RFI video predates Microsoft's banner that agent flows are now the "classic" experience and workflows the new one [2][3].
- Boundaries: build steps for RFI and approvals are in the Power Platform course articles `copilot-studio-request-for-information` and `copilot-studio-approvals` (not linked: other course, not in the allowed link list); agent inventory and lifecycle in unit 13; EU AI Act in unit 15; incident response in unit 17; operations in unit 20.
- Our recommendations, not from a source: five checkpoint questions, autonomy ladder, metrics table, adapted 48-hour table, worked example (illustrative numbers), kill switch rules.
- Volatile: preview status of multistage and AI approvals [12]; agent flows vs workflows naming; Agent 365 licensing [9].

## Review log

### Round 1: draft 2026-12-04

- No source article for this course; researched from Microsoft Learn (guidance, Power Automate, Power Platform admin, Entra), Microsoft Copilot Blog, Power Platform Blog and Microsoft Inside Track.
- WebFetch budget (shared) was exhausted; Learn pages [5][6][7][8][11] were read from Microsoft's published Markdown source files. The Learn page for multistage approvals was opened later [12] (still preview). The Learn page for request for information could not be opened; RFI facts come from Microsoft's product blog post [2]. Open issue: confirm the current status (preview or GA) of request for information on Learn; the article does not state one.
- Internal links checked: course page (3x), units 8, 13, 15, 16, 17 (artikel-slugs.txt); entities human-in-the-loop, agent-kill-switch, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4123.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Opened the Learn page for request for information [13] (added as source): action sits under "Human review" in the designer, not a "Human in the loop" connector (corrected); Outlook only; no recipients outside the tenant; first response wins; no preview label shown. Added these limits to the RFI section, FAQ and limits list. Round 1 open issue on RFI status closed.
- Multistage and AI approvals still preview per [12]; flow limits [5] and Agent 365 facts [9] consistent with units 13, 15 and 16.
- Word count (`wc -w`, H1 to end of conclusion): 4172.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent; meta title 52 and description 150 characters (annotation corrected); 7 FAQs; course page 2x; prev (unit 13) and next (unit 15) links correct.
- SEO: H2 "The checkpoint tools in Copilot Studio" renamed to "Human in the loop tools in Copilot Studio" so the keyword appears in an H2.
- No expert errors found; RFI limits and preview labels consistent with Round A.
- Word count (`wc -w`, H1 to end of conclusion): 4174.
