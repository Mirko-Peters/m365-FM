# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Autonomous Agents: Build Them Safely (51 characters) |
| Meta description | When an autonomous agent beats a flow, how event triggers work, the maker-credential risk, credit costs and a guardrail checklist for Copilot Studio. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-autonomous-agents/` |
| Main keyword | Copilot Studio autonomous agents |
| Search intent | Practical and design: "When should an agent act on its own instead of a Power Automate flow, how do I build one with event triggers in Copilot Studio, and how do I keep it safe and affordable?" Audience: makers and solution architects who already build agents and flows, plus the admins who approve them |
| Secondary keywords | Copilot Studio event triggers, autonomous agent vs Power Automate, agent maker credentials trigger, trigger payload, test trigger Copilot Studio, monitor autonomous agents, autonomous agent cost Copilot Credits, agents think flows act |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,208 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio autonomous agents event triggers how to build securely".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Event trigger overview" (November 4, 2026) | 2,000 | authoritative: credentials warning, payload, billing, throttling | reference style, no decision help between agent and flow, no cost example |
| learn.microsoft.com "Design autonomous agent capabilities" (November 6, 2026) | 1,200 | design principles, least privilege, "don't rely on instructions" | no build steps, no cost, no worked example |
| learn.microsoft.com "Add an event trigger" (September 9, 2026) | 900 | click path, test trigger, publish warning | no guardrails beyond the warning |
| microsoft.github.io agent-academy "Add event triggers" | 2,500 | hands-on lab | lab tenant focus, no production security or cost planning |
| m365.fm blog "Build an autonomous agent with Copilot Studio triggers" (own site) | varies | step-by-step | blog post; this unit links to it |

**Gaps this article fills:** No ranking page combines the "agent or flow" decision, the build and test path, the maker-credential risk with a concrete service account pattern, a credit calculation for schedules and events, the rate limits that throttle bursts, and a monitoring routine. This unit adds all of that, plus a production version of the course's Excel RFI agent.

---

# Copilot Studio Autonomous Agents: When to Use Them and How to Build Them Safely

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** A Copilot Studio autonomous agent acts without a user prompt. An event trigger, such as a new SharePoint item, a Dataverse change or a schedule, sends a payload, and the agent decides which tools and topics to use [1][3]. Use one when the input varies and needs judgment. Keep a Power Automate or agent flow when the steps are fixed. Event triggers run with the maker's credentials and every run costs Copilot Credits, even for Microsoft 365 Copilot users, so a safe build starts with a least-privilege account, narrow scope and a cost limit [1][4].

> **Key takeaways**
> - Autonomy comes from event triggers. They need generative orchestration and environments with solution-aware cloud flow sharing turned on [1].
> - "Event triggers can only use the agent maker's credentials." Anyone who uses the agent may reach what those credentials reach [1].
> - Each trigger payload "is processed like a message from a user" and is billed. The Microsoft 365 Copilot license exemption doesn't apply to autonomous runs [1][4].
> - A recurrence every 10 minutes is 4,320 runs a month. At 7 credits per run that is about 30,000 credits, more than one $200 pack (as of December 2026) [4][8].
> - Microsoft's own advice: "Don't rely on instructions" to stop unauthorized actions. Enforce limits in permissions and tools [3].
> - Test with **Test trigger** before you publish. After publishing, the agent reacts every time the trigger fires [2].
> - Watch runs on the **Activity** page and trends on the **Monitor** page, which shows sessions from the last 360 days [2][5].

> **About this unit:** This is unit 18 of 20 of **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It explains when an agent should act on its own and how to build one you can defend to security and finance. The previous unit compares [agent flows and Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/). The next unit covers [ALM and pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).

## What the two videos show

The first video, "AI Agents vs. Power Automate: The Real Difference Explained", separates two kinds of automation. Workflows follow fixed triggers, conditions and actions. Agents work from goals and choose tools at run time. It ends with a hybrid model: "agents think, flows act". That model still fits the current product. Microsoft describes agent flows as deterministic ("The same input always produces the same output") and agents with generative orchestration as the part that decides [7].

The second video, "Build an Autonomous AI Agent in Microsoft Copilot Studio", builds an agent that answers Excel requests for information (RFIs). Power Automate watches a shared mailbox, stages the file in SharePoint, the agent answers each row from its knowledge, and a flow mails the finished file back. Two updates:

- The video starts the agent from a Power Automate flow. Current Copilot Studio can also start it with an event trigger on the agent itself [1][2]. Both are autonomous runs and both are billed [4].
- The video's credit and timing remarks predate the Copilot Credit rate table. Use the current rates below.

The video's scaling advice still holds: use named Excel tables, not ranges, and review AI answers before they leave the company.

## Agent or flow: a decision you can defend

Autonomy is not a feature to turn on. It's a design choice with costs. Ask four questions.

| Question | Points to a flow | Points to an agent |
|---|---|---|
| Is the input structured? | Fixed fields, known formats | Free text, mixed documents, emails |
| Are the steps known in advance? | Yes, the same path every time | No, the right tool depends on content |
| Does a wrong step cause harm? | High harm, needs a fixed audit path | Low harm, or a human checks the result |
| Is volume high? | Thousands of runs a day | Tens to hundreds a day |

If three answers point to a flow, build a flow. Unit 17 shows whether that should be an [agent flow or a cloud flow](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/).

**Typical good fits for an autonomous agent:**

- Triage of incoming requests written in free text: classify, look up context, route.
- Answering questionnaires or RFIs from approved knowledge, with a human review.
- Checking new records for duplicates or missing context and creating a follow-up task. Microsoft's own sample instruction: "When a new row is added, check if it's a duplicate account. If there's a duplicate, create a To Do task to investigate, and include details about the changes and duplicates" [1].

**Poor fits:**

- Payroll, payments, access changes or anything legally binding without a human step.
- High-volume data sync. A flow is cheaper and predictable.
- Anything where you can't explain afterwards why a step happened.

**The hybrid pattern.** Let the agent decide and let flows act. The agent reads the payload and chooses. Each action that changes a system is an agent flow with fixed inputs and outputs, error handling and logging. You get judgment where you need it and a predictable audit trail where you need that.

## Anatomy of a Copilot Studio autonomous agent

An autonomous agent in Copilot Studio has five parts.

1. **Event trigger.** Starts the run. Examples: "When an item is created in SharePoint", "When a file is created in OneDrive", "When a task is completed in Planner", a **Recurrence**, or a Dataverse row "added, modified or deleted" [1].
2. **Payload.** The data the trigger sends. Each trigger provides default content you can extend with your own text and instructions, for example "Use content from `Body`" [1][2].
3. **Instructions.** The agent's general instructions plus optional payload instructions. They must not conflict: "Conflicts in instructions can cause an error or unexpected results" [1].
4. **Tools and topics.** What the agent may call. The agent needs actions or topics to call in response, plus instructions for when to call them [2].
5. **Knowledge.** What it answers from. For autonomous agents, keep it narrow and internal (unit 14, [agent knowledge](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-knowledge-sources/)).

Event triggers are "only available for agents with generative orchestration turned on" [1]. You can add them only "in environments where solution-aware cloud flow sharing is turned on" [1]. Which triggers you see depends on your data policies [1].

"Event-driven execution doesn't mean the agent runs continuously" [3]. The agent sleeps until an event arrives. Cost and risk scale with how often that happens.

## Build a Copilot Studio autonomous agent: the click path

As of December 2026 the steps are [2]:

1. Open the agent and check that generative orchestration is on.
2. On the agent's **Overview** page, go to **Triggers** and select **Add trigger**.
3. Pick the trigger, for example a SharePoint or Dataverse trigger.
4. Sign in for the connection. This is the maker's credential (see the next section).
5. Select **Next**, set the event parameters (site, list, table, filter) and define the payload.
6. Write payload instructions that tell the agent what to do with this kind of event.
7. Make sure the tools the agent will call exist and are described well.

To change a trigger later, open the **…** menu beside it and choose **Edit in Power Automate**. There you edit the **Parameters** or **Code view** tab. The **About** tab lists the available variables [2]. Trigger conditions in code view are the cheapest filter you have: a run that never starts costs nothing.

### Configure actions for unattended use

"If you want your agent to run autonomously, configure each action with maker authentication that doesn't require user input" [1]. An action that asks for user sign-in will stop the session, because nobody is there to sign in. Microsoft also advises "calling fewer than 15 actions or topics consecutively", because long sequences run less reliably [1]. If a run needs more steps, move them into one agent flow.

Some connectors fail inside agents. Microsoft says "Agents might not be able to run every connector successfully" and suggests a Power Automate flow action as a workaround [1].

### Test before you publish

Until you publish, a new trigger doesn't fire on its own. You send payloads by hand [2]:

1. Cause the event once, for example create a test item in the list.
2. On the **Overview** page, select the **Test trigger** icon beside the trigger. Recent event instances appear.
3. Pick one and select **Start testing**.
4. Open the activity map with the map icon at the top of the test pane to see each step.

Microsoft is direct: "Ensure you test the agent thoroughly before publication, because after you publish an agent with a new trigger, your agent reacts automatically each time its triggers are activated" [1]. Test with a bad payload too: an empty body, a wrong file type, a sender from outside.

## The credential problem, and how to solve it

This is the part that decides whether security signs off.

"Event triggers can only use the agent maker's credentials for authentication." These credentials "might allow users of an agent to use the agent to access data and systems." And: "If you publish an agent with authenticated event triggers, users might access information or prompt the agent to perform actions by using the author's credentials" [1]. Copilot Studio shows a warning about this before you publish [2].

In plain terms: if you build the trigger with your own account, the agent acts as you. If you are an admin, it acts as an admin.

**A production pattern:**

1. Create a dedicated service account for each autonomous agent or small group of related agents. Give it a license that covers the connectors it uses.
2. Grant it only what the job needs: one SharePoint list with contribute rights, one Dataverse table through a custom security role (unit 7, [Dataverse security roles](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/)), one mailbox. Microsoft's guidance: "if the agent only needs to read a database, don't also give it write access" [3].
3. Build or re-authenticate the trigger connections and maker-authenticated actions with that account.
4. Put the agent in a solution, with connection references bound to the service account in each environment (unit 19).
5. Protect the account: Conditional Access, no interactive mailbox use, monitored sign-ins, and a named human owner.
6. Review the account's permissions every quarter, and whenever someone adds a tool to the agent.

**Payload risk.** "Trigger payloads can potentially contain sensitive information that an agent can output in other locations through actions" [1]. An email body can end up in a Dataverse row, a Teams post or a reply to someone else. Two controls help. First, restrict where the agent can write: fewer tools, fixed recipients. Second, treat payload text as untrusted. An incoming email can contain instructions aimed at the agent. Microsoft's advice on input: "Ensure that the events or data triggering the agent are authentic and expected", for example by checking the sender or keywords, and "only authorized systems or users should be able to invoke its functions" [3].

**Admins can say no.** Administrators can block makers from using event triggers, or block triggers in an environment, through data policies [1]. A sensible default is: triggers blocked in personal and team zones, allowed in managed environments after review (unit 8, [governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/)).

## What autonomy costs

### The billing rules

"Each trigger payload that an event trigger sends to an agent is processed like a message from a user, and the agent's response is billed at the Copilot Credits billing rates" [1]. Agent flows called during a trigger response are charged at the standard rate "even for users in your organization who have a Microsoft 365 Copilot license", and they are blocked when the environment has no credits [1].

The billing page adds that when an agent runs autonomously, for example after an event trigger or a Power Automate flow starts it, the agent flow runs it starts are charged at the standard rate even if users have Microsoft 365 Copilot licenses [4]. The licensed-user exemption covers agents that operate under the licensed user's own identity; a trigger runs on the maker's credentials [1][4]. Relevant rates as of December 2026 [4]:

| Activity | Copilot Credits |
|---|---|
| Generative answer | 2 |
| Agent action | 5 |
| Tenant graph grounding | 10 |
| Agent flow actions | 13 per 100 actions |
| Reasoning model tokens (premium) | 10 per 1,000 billed tokens, on top of the feature rate |

Prices: $200 per month for a pack of 25,000 credits (billed annually, no rollover) or $0.01 per credit pay-as-you-go [8].

### A calculation you can repeat

Assume a typical run uses one generative answer and one agent action: 7 credits.

| Trigger pattern | Runs per 30 days | Credits | Pay-as-you-go |
|---|---|---|---|
| Recurrence every 10 minutes | 4,320 | 30,240 | about $302 |
| Recurrence every hour | 720 | 5,040 | about $50 |
| Once per weekday at 8:00 | about 22 | 154 | about $1.50 |
| SharePoint item created, 3,000 items a month, 2 agent actions per run (12 credits) | 3,000 | 36,000 | about $360 |

These are illustrations with the official rates. Two things push real numbers up. A reasoning model adds token charges: Microsoft's own example bills 14,100 tokens in one turn for 141 extra credits [4]. And each agent flow the agent calls adds its actions. Run a pilot, read the consumption in the Power Platform admin center, then set the schedule.

**Cost rules of thumb:**

- Use the slowest schedule that meets the business need.
- Filter in the trigger, not in the agent. A trigger condition that drops 80% of events cuts cost by 80%.
- Use a standard model unless reasoning clearly helps.
- Set an environment credit allocation. Agent monthly limits don't stop the agent flows it calls [4].

### Rate limits that throttle bursts

Cost is one limit. Throughput is another. Generative AI messages, which include orchestration, agent actions, agent flow actions and generative answers, are limited by billing tier as of December 2026 [6]:

| Billing | Requests per minute | Requests per hour |
|---|---|---|
| 1 to 10 prepaid packs | 50 | 1,000 |
| 11 to 50 packs | 80 | 1,600 |
| 51 to 150 packs | 100 | 2,000 |
| Each extra 10 packs above 150 | +1 | +20 |
| Pay-as-you-go | 100 | 2,000 |
| Trial or developer environments | 10 | 200 |

A bulk import of 2,000 list items fires 2,000 triggers, and each run uses several generative messages. That can exceed the hourly limit on a small tenant. Microsoft warns that "autonomous agents, or agents that trigger many flows and downstream API calls" can hit these limits [6]. The trigger page adds: "If triggers activate too frequently, your agent might use more resources than expected" and "your service could be throttled" [1]. Turn the trigger off during migrations and bulk loads.

## Guardrails: a checklist from Microsoft's guidance

Microsoft's design principle is: "Design autonomy around explicit permissions, decision boundaries, and human oversight. Define what the agent can do independently, when it must stop or request approval, and how you verify its results" [3]. As a release checklist:

- [ ] **Scope.** One task or domain. Written down: what the agent does and "where its authority ends" [3].
- [ ] **Data.** Accurate, current knowledge. Web search off unless needed. "garbage in, garbage out" [3].
- [ ] **Least privilege.** Service account with only the rights needed [3].
- [ ] **Input authenticity.** Sender, domain or keyword checks before the agent acts [3].
- [ ] **Platform limits, not prompts.** "Don't rely on instructions, such as 'only send an email after checking a knowledge source,' to prevent unauthorized actions" [3]. Limit tools, recipients and write targets.
- [ ] **Human oversight.** Approval or confirmation before sensitive actions [3]. Use the RFI action from unit 15, [request for information](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/), or the approvals from unit 16.
- [ ] **Sandbox and staged rollout.** Test in a non-production environment, then expand in stages while you monitor [3].
- [ ] **Small steps.** "Small, incremental expansions of responsibility are safer than giving the agent too much autonomy all at once" [3].
- [ ] **Logging and alerts.** Log triggers, decisions and actions. Alert when the agent touches data it normally doesn't [3].
- [ ] **Cost limit.** Environment allocation and a pay-as-you-go alert [4].
- [ ] **Kill switch.** A named person who can turn off the trigger, and a documented way to do it.

## Monitor what the agent does

Two places in Copilot Studio show autonomous behavior.

**Activity page.** After publishing, every trigger and the agent's reaction appear step by step on the **Activity** page [2]. Use it to answer "why did the agent do that?" for a single run.

**Monitor page.** For trends, the **Monitor** page shows, for agents on the standard harness [5]:

- **Run outcomes**: outcome per session, downloadable as CSV, with average duration of successful and failed runs.
- **Trigger use**: how often each trigger started a session and which events produced the most failed runs.
- **Tool use**: how often tools start and succeed, filterable by main agent or child agent.
- **Knowledge source use**: top sources with response quality and the share of sessions with errors.

You can view sessions from the last 360 days [5]. The page has no single success-rate number; you read it from run outcomes and tool success [5].

**A weekly routine for the first month:**

1. Open **Trigger use**: are there more events than expected? Tighten the trigger filter.
2. Open **Run outcomes**: read every failed run on the Activity page.
3. Open **Tool use**: a tool with low success is often a connector or authentication problem.
4. Compare credits used with the estimate in the Power Platform admin center.
5. Sample ten outputs and check them by hand.

After a month of clean results, move to a monthly review.

## Worked example: the Excel RFI agent in production

This rebuilds the second video's agent with the guardrails above. Sales receives supplier questionnaires as Excel files and wants first answers drafted automatically.

**Design decisions:**

- **Trigger:** a Power Automate flow on the shared mailbox, as in the video, because it can filter attachments before anything is billed. It checks the sender domain against a list of known customers and the file type (.xlsx). Everything else goes to a human queue.
- **Staging:** the flow saves the file to a SharePoint library and records file ID and message ID. The file must contain a named table; if not, the flow replies with a template request and stops.
- **Hand-off:** the flow starts the agent through the Microsoft Copilot Studio connector with a short structured message: file ID, table name, message ID. This is an autonomous run and is billed [4].
- **Reasoning:** the agent answers each row from approved internal knowledge only: product sheets and the security FAQ. Web search is off. Answers it can't ground are marked "needs review", not guessed.
- **Acting:** one agent flow writes all answers back in one batch and saves the file. Batching keeps the flow action count low.
- **Human step:** the account manager gets an approval with the file. Only after approval does a flow reply to the original email. The agent never mails customers directly.
- **Identity:** a service account with access to this mailbox and this library only.

**Cost estimate:** 40 questionnaires a month, 60 rows each. If each row needs one generative answer (2 credits), that is 4,800 credits. Add one agent action per file (5 × 40 = 200) and a 30-action flow per file (40 × 30 = 1,200 actions = 156 credits). Total about 5,156 credits, about $52 a month at pay-as-you-go [4][8]. Measure in a pilot: knowledge grounding and longer answers can change it.

The m365.fm blog has a [step-by-step trigger walkthrough](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/) and a post on [Dataverse event triggers](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-dataverse-event-triggers-and-event-grid/).

## A second example: duplicate check on new accounts

A sales operations team wants new Dataverse accounts checked for duplicates.

1. Trigger: Dataverse "row added" on Account, with a filter on the owning business unit.
2. Payload instruction (adapted from Microsoft's sample [1]): "When a new row is added, check if it's a duplicate account. If there's a duplicate, create a To Do task to investigate."
3. Tools: a read-only Dataverse search and a "create task" agent flow that can assign tasks only to the sales ops team.
4. No merge, no delete. The agent suggests; a person decides.
5. Volume: about 400 new accounts a month, about 3,000 to 5,000 credits depending on actions per run.

The value is not speed. It's that someone looks at every possible duplicate the day it appears.

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Building the trigger with your admin account | The agent acts with admin rights [1] | Dedicated least-privilege service account |
| Guardrails written only in instructions | Instructions can be bypassed [3] | Limit tools, recipients and permissions |
| Assuming Microsoft 365 Copilot licenses cover it | Autonomous runs are always billed [4] | Budget every run |
| Recurrence every few minutes "to be safe" | Thousands of billed runs [1][4] | Slowest schedule that works |
| Publishing without Test trigger | The agent reacts to live events immediately [1] | Test with real and bad payloads |
| Long chains of actions | Unreliable runs [1] | Fewer than 15 consecutive steps; batch in a flow |
| Bulk loads with triggers on | Throttling at the hourly limit [6] | Turn off triggers during imports |
| No owner for the agent | Nobody notices failures | Named owner and weekly Monitor review |

## Limits and licensing as of December 2026

- **Requirements:** generative orchestration on; solution-aware cloud flow sharing on in the environment; triggers allowed by data policies [1].
- **Authentication:** triggers use only the maker's credentials [1][2].
- **Billing:** every payload is billed like a user message; agent flows during trigger responses are charged for all users [1][4].
- **Prices:** $200 per 25,000-credit pack per month, $0.01 per credit pay-as-you-go [8].
- **Rate limits:** from 10 requests per minute in trial environments to 100 on pay-as-you-go [6].
- **Monitoring:** 360 days of sessions on the Monitor page [5].
- **Reliability:** fewer than 15 consecutive actions or topics recommended [1].

## FAQ

### What is an autonomous agent in Copilot Studio?

An agent that acts without waiting for a user prompt. An event trigger starts it, and it uses its instructions, tools and safeguards to decide what to do [3][1].

### How do I make a Copilot Studio agent autonomous?

Turn on generative orchestration, then add an event trigger on the agent's **Overview** page under **Triggers** > **Add trigger**. Test it with **Test trigger** before you publish [2].

### Do autonomous agents cost extra with Microsoft 365 Copilot?

Yes. Autonomous runs are billed in Copilot Credits even when users have Microsoft 365 Copilot licenses [4].

### Whose permissions does an event trigger use?

The agent maker's. That is why production triggers should use a dedicated least-privilege service account [1].

### When should I use Power Automate instead of an autonomous agent?

When the steps are fixed, the input is structured, the volume is high or every step must be auditable. Use an agent where judgment on varied input adds value [7].

### Can an admin block event triggers?

Yes. Admins can block makers from using event triggers, or block triggers in an environment, with data policies [1].

### How do I see what an autonomous agent did?

Use the **Activity** page for individual runs and the **Monitor** page for run outcomes, trigger use and tool use over the last 360 days [2][5].

## Conclusion and next steps

An autonomous agent is worth it when input varies and judgment helps. It is a liability when it runs with a maker's broad rights, fires every few minutes and is guarded only by its instructions. Build it the other way round: narrow scope, service account, filtered triggers, flows for every action that changes data, a human before anything leaves the company, and a weekly look at the Monitor page.

**Do this next:**

1. Pick one process with free-text input and low risk.
2. Write the scope and the line where the agent's authority ends.
3. Create a service account with only the rights that process needs.
4. Build the trigger with a filter, test it with good and bad payloads, then publish.
5. Estimate credits, set an environment allocation, and review after one month.

The next unit, [ALM and custom connectors](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/), shows how to ship this agent and its connections through environments. The course finishes with a [Planner automation agent](https://www.m365.fm/learn/course/power-platform-advanced/planner-automation-agent/). All units and the final test are on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

Related glossary entries: [Autonomous agent](https://www.m365.fm/entity/autonomous-agent/), [Generative orchestration](https://www.m365.fm/entity/generative-orchestration/), [Least privilege](https://www.m365.fm/entity/least-privilege/) and [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Event trigger overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about (S)
2. Add an event trigger (last updated September 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-trigger-event (S)
3. Design autonomous agent capabilities (guidance; last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/autonomous-agents (S)
4. Copilot Credits billing rates and management. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
5. Monitor autonomous agents (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/analytics-improve-agent-health (S)
6. Quotas and limits, Copilot Studio (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas (S)
7. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
8. Microsoft Copilot Studio licensing guidance (capacity pack and pay-as-you-go; no date shown). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 18 "Autonomous agents". Videos: xgTJs5agyBM (AI Agents vs. Power Automate: The Real Difference Explained), ifcqYOHpbGk (Build an Autonomous AI Agent in Microsoft Copilot Studio, Excel RFI).
- Video flags: ifcqYOHpbGk starts the agent from a Power Automate flow; direct event triggers on the agent now exist [1][2]; credit remarks predate the current rate table [4]. xgTJs5agyBM mentions supervision "through the agent feed" (from the summary); not verified on the pages opened, not repeated.
- Boundaries: agent flow vs cloud flow licensing is unit 17 (linked, not repeated); RFI and approvals are units 15 and 16 (linked); ALM and connection references are unit 19.
- Our recommendations, not from a source: service account pattern details, "triggers blocked in personal zones" default, weekly routine, kill switch, cost table (illustrative: 7 credits per run = one generative answer plus one agent action), both worked examples and their numbers. Prompt-injection wording is our interpretation of [3]'s input-authenticity principle.
- Volatile: rate table and licensed-user exceptions [4], prices [8], rate limits [6], Monitor page features and 360-day window [5], click paths [2].
- [4] did not show a last-updated date in the extract read today.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 18 section of `copilot-studio-guide.md` and the English video summaries of xgTJs5agyBM and ifcqYOHpbGk in `data/video_seo/en.json.gz`.
- 8 Microsoft sources opened today (7 Microsoft Learn, 1 microsoft.com). New compared to the guide: Add an event trigger [2], Monitor autonomous agents [5], quotas rate limit table [6].
- Internal links checked in repo data: course page (3x), units 7, 8, 14, 15, 17 (previous), 19 (next), 20 from `artikel-slugs.txt`; blog keys `build-autonomous-agent-copilot-studio-triggers-step-by-step`, `copilot-studio-dataverse-event-triggers-and-event-grid` in `data/sidebar_related.json`; entities autonomous-agent, generative-orchestration, least-privilege, copilot-credits, mirko-peters in `data/entities.json`.
- Word count (`wc -w`, H1 to end of conclusion): 4,137.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [1] to [8] today. Confirmed: requirements (generative orchestration, solution-aware cloud flow sharing), all credential, payload, billing, throttling and "fewer than 15" quotes on [1]; click path, Test trigger and Activity page on [2]; all guidance quotes on [3]; rates, 14,100-token example and Manage Agents tip on [4]; Monitor sections and 360-day range on [5]; rate limit tiers on [6]; prices on [8].
- Fixed: Microsoft's duplicate-account sample quoted in full; "keeps 360 days" changed to "shows sessions from the last 360 days" (the page describes a view range, not retention); the licensed-user exception was quoted as rate-table text but [4] words it as a rule about agent flow runs started by autonomous agents, now paraphrased; added the "+1/+20 per extra 10 packs above 150" row from [6].
- Open: whether the trigger payload response itself is free for licensed users is not stated in one sentence on [4]; the article infers billing from [1] (payload billed like a user message) and the identity condition in [4].

### Round B: critic/SEO/expert 2026-12-04

- SEO: main keyword added to two H2s ("Anatomy of a Copilot Studio autonomous agent", "Build a Copilot Studio autonomous agent: the click path"). Meta title 51, description 149 characters. Short answer before the first H2 answers the intent (what, when, how, risk, cost). FAQ 7 real-search questions; course page 2x plus "course page" link in conclusion; prev (unit 17) and next (unit 19) links correct.
- Expert: worked example now names how the flow hands off to the agent (Microsoft Copilot Studio connector). No factual errors found; the service account pattern and cost tables are marked as our recommendations in the editorial notes.
- Open (from Round A): billing of the trigger payload response itself for licensed users is inferred, not stated in one sentence on [4].

