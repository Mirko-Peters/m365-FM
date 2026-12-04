# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Agent Examples: Autonomous Agents (49 characters) |
| Meta description | Real Copilot Studio agent examples: check whether you need an agent, score use cases, then build an autonomous agent with event triggers, safely. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/` |
| Main keyword | Copilot Studio agent examples |
| Search intent | Inspiration and how-to: "Which agents do companies really build in Copilot Studio, do I need one, and how do I build an autonomous one that runs without a user?" Audience: makers and business owners who finished a first agent and want a real use case |
| Secondary keywords | Copilot Studio autonomous agent, Copilot Studio event triggers, Copilot Studio use cases, autonomous agent examples, agent personas, agent use case prioritization, Copilot Studio RFI agent Excel, Copilot Credits autonomous agent cost, maker credentials trigger |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,106 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "copilot studio agent examples use cases autonomous agent" and "Copilot Studio autonomous agents examples event triggers". The first page holds Microsoft Learn training modules (describe use cases for agents, build an autonomous agent, an online workshop), the Learn pages on event triggers and the autonomous agents guidance, the Microsoft Copilot blog post that introduced autonomous capabilities, the Microsoft adoption scenario library (for example a banking customer inquiry agent), Microsoft's "AI agents types and uses" page, the Agent Academy lab on event triggers and a few community overviews.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: event trigger overview and "Add an event trigger" | 800 to 1,500 | exact steps and security warnings | no use case selection, no cost example |
| Learn: autonomous agents guidance | 1,500 | strong guardrail list | no beginner example, no "do I need one" test |
| Learn training modules and Agent Academy | 500 to 2,000 per unit | hands-on labs | sample scenarios only, little on cost or credentials |
| Microsoft blog and scenario library | 600 to 1,200 | many example ideas | marketing tone, no limits, no decision method |

**Gaps this article fills:** Example lists show what is possible. They don't help you decide which example fits your team, and they rarely say what an autonomous run costs or whose permissions it uses. This article starts with the decision (personas, a value, frequency and feasibility score, a "no agent needed" test), then gives a table of realistic autonomous use cases, rebuilds the course's Excel RFI agent with current Copilot Studio features, and adds a cost calculation and a safety checklist, all as of December 2026. First-agent basics (unit 14) and the agent versus flow decision (unit 16) are only linked.

---

# Copilot Studio Agent Examples: Real Autonomous Agents and How to Check You Need One

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Good Copilot Studio agent examples share three traits: a clear persona, a task that happens often and is worth time, and data the agent can actually reach. Typical examples are an agent that answers Excel RFIs from approved documents, one that classifies new files in a SharePoint library, a ticket triage agent and a daily status brief. Autonomous agents go one step further. An event trigger, such as a new SharePoint item, a new OneDrive file or a schedule, starts the agent without a user prompt [1]. Before you build one, check that a flow or the standard Microsoft 365 Copilot doesn't already solve the problem, and plan for cost and permissions: triggers run with the maker's credentials and every trigger run is billed in Copilot Credits [1].

> **Key takeaways**
> - Define the persona first: role, responsibilities and work environment. "All employees" is not a persona.
> - Score each use case on value, frequency and feasibility. Build the top one, not the most exciting one.
> - An agent becomes autonomous through event triggers. Triggers need generative orchestration [1].
> - Triggers authenticate with the maker's credentials. Use a dedicated account with least privilege [1][3].
> - Each trigger payload is billed like a user message in Copilot Credits. Agent flows started by a trigger cost credits even for users with a Microsoft 365 Copilot license [1][4].
> - Start small, pilot with a named group, measure, then widen. Microsoft's guidance says the same: sandbox first, staged rollout, human oversight for sensitive actions [3].

> **About this unit:** This is unit 17 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you build an autonomous agent and check first whether you need one. The previous unit helps you [decide between an agent, a flow and the Workflows agent](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/). The next unit covers [DLP and governance basics](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/).

## First question: do you need your own agent?

The second video in this unit, "Do You Need a Copilot Studio Agent? Personas and Use Cases", starts with a trap many teams fall into. Someone sees a polished demo, switches on a generic assistant and expects results. For a few weeks there is excitement. Then use drops. The assistant summarizes emails nicely, but it can't answer the questions that cost the team hours each week, such as pricing exceptions or which compliance rule applies to a customer. It was never connected to the price list, the CRM or the sales playbook.

The video's point is that the slower path is often the faster one. Teams that stop and ask "who is this for, and what exactly should it make easier?" build agents people keep using. Teams that skip the question keep adding tools that look familiar but don't deliver.

Before you open Copilot Studio, run this quick test. If you answer "yes" to any of the first three questions, you probably don't need a custom agent yet.

| Question | If yes |
|---|---|
| Does Microsoft 365 Copilot or Copilot Chat already answer this well from the user's own files and mail? | Teach people to use it. No build needed. |
| Is the task a fixed sequence with no judgment, such as "copy the attachment, rename it, notify the owner"? | Build a flow. See [unit 16](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/). |
| Is it a simple Q&A over one SharePoint site for a small group? | A simple agent from Agent Builder may be enough. See [unit 15](https://www.m365.fm/learn/course/power-platform-foundations/agent-builder-vs-copilot-studio/). |
| Does the task need your own data, several steps, tools or actions in business systems? | A Copilot Studio agent fits. |
| Must it run without anyone asking, when something happens? | An autonomous agent with an event trigger fits. |

## Personas: who is the agent for?

In the video, a persona is not a marketing profile with hobbies. It is three things: the role, the responsibilities and the environment of the person the agent serves. Those three decide what the agent must know, how it should answer and what tone it should use.

The video contrasts two designs. An agent for "all employees" has to cover HR policy, IT support and document requests at once and is good at none of them. An agent for a field service technician who needs compliance answers at the customer site is different from the first minute. That person is mobile, short on time and needs precise, binding instructions. So the agent connects to the compliance database, answers briefly and avoids long explanations.

Write each persona on one card:

| Field | Example: IT helpdesk agent | Example: finance analyst |
|---|---|---|
| Role | first-level IT support staff | analyst in the controlling team |
| Responsibilities | solve common incidents, escalate tickets | expense checks, approval rules, month-end reports |
| Environment | under time pressure, at a desk, many parallel chats | numbers, approval chains, sensitive data |
| Knowledge needed | troubleshooting articles, outage status, ticket system | expense policy, approval matrix, finance reports |
| Answer style | short steps, exact commands | precise figures with the source, no guessing |
| Biggest risk | outdated fix steps | sensitive data shown to the wrong person |

The persona card is also a scope tool. When someone asks "could the agent also remind people about timesheets?", check the card. If it doesn't help the persona with their main job, it doesn't belong in version one.

## Use cases that matter: value, frequency, feasibility

Brainstorming always produces dozens of ideas. Finance wants reports, HR wants onboarding help, sales wants proposals, IT wants faster ticket triage. The video warns against handing all of them to one agent, which then behaves "like an overwhelmed intern". Instead, score each idea on three axes:

- **Value:** how much time, money or risk does it save each time?
- **Frequency:** how often does it happen? Daily beats quarterly.
- **Feasibility:** is the data reachable, clean and allowed? Can the agent act through an existing connector?

A simple scoring sheet, 1 (low) to 3 (high):

| Use case | Value | Frequency | Feasibility | Total | Decision |
|---|---|---|---|---|---|
| Answer supplier information requests (RFI) in Excel | 3 | 2 | 3 | 8 | build first |
| Triage new IT tickets and suggest a fix | 3 | 3 | 2 | 8 | build second, after cleaning the knowledge base |
| Draft thank-you notes after customer meetings | 1 | 2 | 3 | 6 | use Copilot in Outlook instead |
| Predict next year's budget | 3 | 1 | 1 | 5 | not an agent task |

The scores are our example. The method is the point: you build the case where all three axes are strong, and you write down why the others wait.

## What makes an agent autonomous

A classic agent waits for a user to type. An autonomous agent starts on its own. In Copilot Studio, the mechanism is the **event trigger**. Microsoft describes it this way: "Unlike topic triggers, which require input from a user, event triggers allow an agent to act autonomously in response to the specified event" [1].

Examples of events that can start an agent [1]:

- an item is created in a SharePoint list,
- a file is created in OneDrive,
- a task is completed in Planner,
- a set amount of time passed (a **Recurrence** trigger), for example every morning at 7:00.

Which triggers you see depends on your organization's data policies [1]. When the event fires, the trigger sends a **payload**, a JSON or plain text message with information about the event, to the agent as a message [1]. You can add your own content and instructions to the payload [2]. The agent reads the payload and its own instructions and decides which tools or topics to call [1][2]. That decision step is why event triggers require **generative orchestration** [1]. The agent plans; a fixed topic tree can't.

Autonomous does not mean unsupervised, and it doesn't mean the agent runs all the time. Microsoft's guidance says autonomous agents "can act without waiting for a user prompt", use the instructions, tools and safeguards you define, and that event-driven execution doesn't mean the agent runs continuously [3]. It recommends designing autonomy around "explicit permissions, decision boundaries, and human oversight": what the agent may do alone, when it must stop or ask for approval, and how you check its results [3].

## Real autonomous agent examples

The following examples are realistic first projects. They are illustrations, built from the trigger types Microsoft documents [1] and the course videos. Each one names the persona it serves.

| Example | Trigger | What the agent does | Human checkpoint | Persona |
|---|---|---|---|---|
| Excel RFI answering | email with an .xlsx attachment in a shared mailbox (through a flow) | reads each question, answers from approved documents, writes answers back | sales owner reviews before the file goes out | presales |
| Document intake | new file in a SharePoint library | classifies the document, fills metadata, routes it to the right team | owner confirms unclear cases | records team |
| Ticket triage | new item in a SharePoint ticket list | suggests category and priority, links a knowledge article | agent proposes, helpdesk accepts | IT helpdesk |
| Daily status brief | recurrence every weekday at 7:00 | summarizes open items from a list and posts a brief to a Teams channel | none; it changes no data | team lead |
| Task follow-up | Planner task completed | checks the next step in the process and creates the follow-up task | none for low risk | project team |

Microsoft's own examples are a good warm-up. On the **Agents** page, under **Start with an agent template**, Copilot Studio offers templates such as IT Helpdesk, Benefits, Safe Travels, Sustainability Insights, Weather and Website Q&A [8]. They answer questions; none is autonomous out of the box. Microsoft says you are responsible for assessing the safety and legal implications of a template before you use it [8].

Three patterns run through the examples in the table. The trigger is specific, not "any change anywhere". The agent mostly reads and suggests. A person approves anything that leaves the company or changes money, contracts or access.

## Worked example: the Excel RFI agent from the first video

The first video, "Autonomous AI Agent in Copilot Studio for Excel RFIs", builds an agent that answers requests for information. A customer sends an Excel file with dozens of questions about your product, security or compliance. Today someone copies each question, searches documents and types an answer. The video's agent does it row by row and emails the finished file back.

Here is the pattern, updated for current Copilot Studio.

**1. Catch the input with a flow.** A Power Automate flow watches a shared mailbox. It filters for emails with .xlsx attachments, checks the sender's domain and saves the file to a SharePoint staging library. The video uses this flow as the starting point. It also stresses one detail that decides success: the questions must sit in a named Excel table, not a loose range, so that the connector can read and update rows.

**2. Hand over to the agent with a structured prompt.** The flow calls the agent with a short, fixed instruction, for example: "Answer every row in table RFI of file X. Use only approved knowledge. Write the answer into column Answer." Structured prompts make runs repeatable.

**3. Let the agent loop.** In the video, a topic loops through the rows and uses a generative answer node for each question. The answer is written back to the row.

**4. Choose the knowledge carefully.** The video discusses web or internal knowledge. For RFIs, use internal sources only: your security whitepaper, product sheets and past approved answers. Web answers about your own product are a risk.

**5. Return the result.** A second flow emails the completed file to the requester or, better, to the sales owner for review first.

**6. Plan for failure.** If the table is missing or a row can't be answered, the agent marks the row "needs review" instead of guessing, and the flow informs the owner.

**What changed since the video.** In current Copilot Studio you can also start an agent directly with an event trigger, without a separate starter flow [1][2]. For this case the flow still makes sense, because filtering attachments and checking the sender is deterministic work that flows do well. The video's closing rule fits Microsoft's guidance: verify that a triggering event is genuine, for example check the sender of an email [3].

The video's scaling chapter adds two practical lessons: update rows in batches rather than one call per row, and consider Dataverse instead of Excel when volumes grow. Both reduce run time and the number of actions that are billed.

## Add an event trigger: the steps

The path in Copilot Studio as of December 2026 [2]:

1. Open your agent and make sure **generative orchestration** is on. Triggers are only available for agents that use it [1][2].
2. On the agent's **Overview** page, go to the **Triggers** section and select **Add trigger** [2].
3. Select a trigger, for example the SharePoint "when an item is created" trigger or **Recurrence**.
4. Provide the authentication details and select **Next**. Triggers can only authenticate with the agent maker's account [2].
5. Configure the event parameters and the payload. Triggers bring default payload content; add your own content and instructions [2].
6. Give the agent the tools or topics it should call, and instructions for when to call them [2].
7. Test before you publish. Run the event once (for example, add a test item), select the **Test trigger** icon beside the trigger on the **Overview** page, choose the event instance and select **Start testing**. Open the activity map in the test pane to see how the agent reacted [2].
8. Publish. Copilot Studio shows a warning about the author's credentials first. After publishing, the agent reacts every time the trigger fires, and the **Activity** page records each trigger and reaction [1][2].

To change the trigger's parameters later, select the three dots next to it and **Edit in Power Automate** [2]. Triggers need an environment with solution-aware cloud flow sharing turned on [1]. Admins can block event triggers through data policies, by blocking the "Microsoft Copilot Studio" connector; the same block stops automated evaluations that use authenticated accounts [5]. Check with your admin before you promise a date. Unit 18 explains a naming catch with this connector.

## Security: whose permissions does the agent use?

This is the most important sentence in the trigger documentation: "Event triggers can only use the agent maker's credentials for authentication (that is, the credentials you used to authorize the connections)" [1]. The page warns that these credentials might allow users of the agent to access data and systems, and that users might prompt the agent to perform actions with the author's credentials [1].

In plain words: if you authorize a SharePoint trigger with your own account, the trigger works with your rights. If you are a site owner of the HR site, the trigger can see what you see. And a maker can only set triggers on systems the maker can access [2].

Rules that follow from this:

- Authorize production trigger connections with a dedicated account that has access only to the lists, libraries and mailboxes the agent needs. Never use an admin account. Microsoft's guidance is the same in general form: grant only the permissions the agent needs; a read-only task shouldn't have write access [3].
- Keep the trigger's scope narrow: one list, one folder, one mailbox.
- The payload carries data about the event into the agent [1]. Don't let the agent post payload content to channels with a wider audience than the source.
- Avoid very frequent recurrences. If triggers fire too often, the agent can exceed service load quotas and be throttled [1].
- Let the platform enforce limits. Microsoft's guidance warns not to rely on instructions alone to prevent unauthorized actions [3].
- Verify the trigger is genuine, for example check the sender of an email, so attackers can't spoof it [3].

## What an autonomous agent costs

Copilot Studio usage is measured in **Copilot Credits**, the unit that replaced "messages" on September 1, 2025 [7]. Each trigger payload "is processed like a message from a user", and the response is billed at the Copilot Credits rates [1]. Agent flows that the agent calls while it responds to a trigger consume credits at the standard rate, even for users who have a Microsoft 365 Copilot license, and they are blocked when the environment has no credits left [1]. The billing table says the same: when the agent runs autonomously, for example after an event trigger, the agent flow runs it starts are charged [4]. Plan as if every autonomous run costs credits.

A rough calculation with the published rates as of December 2026 [4]: a generative answer costs 2 credits, an agent action 5 credits, and agent flow actions 13 credits per 100 actions.

| Design | Runs per month | Credits per run (example) | Credits per month |
|---|---|---|---|
| Recurrence every 10 minutes, one answer and one action | 4,320 | 7 | 30,240 |
| Recurrence once per weekday at 7:00, same work | about 22 | 7 | about 154 |
| RFI file with 50 rows, 50 generative answers, 10 files a month | 10 | about 100 plus flow actions | about 1,000 plus flow actions |

One prepaid pack is 25,000 Copilot Credits for $200 per pack per month, as of December 2026 [6]. Pay-as-you-go bills only the credits you consume, without an upfront commitment [6]. The first design in the table costs more than a whole pack before any flow actions. The second costs almost nothing. Start with the slowest schedule that does the job.

## Grounding: keep the agent trustworthy

The second video calls knowledge grounding and skills the step that turns a chatbot into a trusted assistant. Grounding means the agent answers from sources you choose, such as SharePoint sites, Dataverse tables or uploaded files, instead of from general model knowledge.

For autonomous agents this matters more, because nobody reads the answer before it is used. A checklist from the video's "keep it trustworthy over time" chapter, combined with Microsoft's guidance [3]:

- [ ] One owner for each knowledge source, with a review date.
- [ ] Old versions removed, so the agent can't find last year's price list.
- [ ] Accurate, relevant data and clear rules. Microsoft's guidance calls this out directly: poor data leads to poor decisions [3].
- [ ] A test set of 20 to 30 real questions with known good answers. Run it after every change.
- [ ] Logging of triggers, decisions and actions, with an alert on unusual access [3].

## Roll out in phases

The video's last chapter is about going live. Its advice matches Microsoft's guidance to test in a sandbox first and deploy in stages while monitoring [3]:

1. **Pilot group.** Ten to twenty people from the persona, by name. Not the whole department.
2. **Success metrics before launch.** For the RFI agent: hours per RFI, share of rows answered without edits, number of errors found in review.
3. **Ambassadors.** One or two pilot users who explain the agent to colleagues and collect feedback.
4. **Protect the scope.** New requests go on a list for version two. The persona card decides.
5. **Widen only on evidence.** If the metrics hold for four weeks, add the next group. Microsoft's guidance puts it the same way: review performance regularly and expand responsibilities gradually as reliability is proven [3].

## Common mistakes

- **Building for "everyone".** No persona, no focus, no adoption.
- **Starting with the most exciting idea** instead of the highest value, frequency and feasibility score.
- **Using your own account for triggers.** The agent then has your rights [1].
- **A recurrence every few minutes "to be safe".** It burns credits and can throttle [1][4].
- **Web knowledge for answers about your own company.** Use internal sources you control.
- **No human checkpoint** before something leaves the company. Microsoft recommends approval or confirmation before sensitive actions [3].
- **Instructions as the only guardrail.** Enforce limits with permissions and data policies [3]. Unit 18 shows how.

## Limits and licensing (as of December 2026)

- Usage is billed in Copilot Credits, from prepaid packs or pay-as-you-go [6]. The pricing page lists "Build autonomous agents" as a feature of those plans [6].
- Trigger payloads are billed at Copilot Credits rates, and trigger-started agent flows are charged even for users with a Microsoft 365 Copilot license [1][4].
- Event triggers require generative orchestration and solution-aware cloud flow sharing in the environment [1].
- Triggers use the maker's credentials only [1].
- Admins can block triggers by blocking the "Microsoft Copilot Studio" connector in a data policy [5].
- Copilot Studio features and names change often. Check the current documentation before you plan a production rollout.

## FAQ

### What is an autonomous agent in Copilot Studio?

An agent that acts without waiting for a user prompt. An event trigger, such as a new file or a schedule, starts it, and it uses its instructions, tools and knowledge to decide what to do [1][3].

### What are good Copilot Studio agent examples for beginners?

Read-mostly tasks with a clear trigger: answering Excel RFIs from approved documents, classifying new files in a SharePoint library, triaging new tickets, or a daily status summary posted to Teams.

### How do I make a Copilot Studio agent autonomous?

Turn on generative orchestration, then select **Add trigger** in the **Triggers** section of the agent's **Overview** page, authenticate, configure the payload, test it with the **Test trigger** icon and publish [1][2].

### Do autonomous agents cost extra if users have Microsoft 365 Copilot?

Yes. Trigger payloads are billed like user messages at Copilot Credits rates, and agent flows called during a trigger response use standard rates even for licensed users [1][4].

### Whose permissions does a triggered agent use?

The maker's. Event triggers authenticate only with the credentials the maker used to authorize the connections, so use a dedicated account with least privilege [1][3].

### Do I need an agent or is a flow enough?

If the task is a fixed sequence without judgment, a flow is enough and cheaper. Use an agent when the task needs language understanding, a choice between tools or answers from knowledge. Unit 16 covers this decision.

### Can an admin stop autonomous agents?

Yes. Blocking the "Microsoft Copilot Studio" connector in a data policy stops makers from adding event triggers in the environments the policy covers [5].

## Conclusion and next steps

The best Copilot Studio agent examples are not the most impressive demos. They are narrow agents for a named persona, doing a frequent task with data they can reach, with a person at the points that matter. Check first whether Copilot, a flow or a simple agent already solves the problem. If you do build an autonomous agent, choose a specific trigger, a dedicated account, internal knowledge and the slowest schedule that works. Pilot it, measure it and widen it only on evidence.

**Your next steps:**

1. Write one persona card and score three use cases on value, frequency and feasibility.
2. Run the "do you need an agent" test on the winner.
3. Build the agent in a test environment, add one event trigger with a service account and test it.
4. Calculate the monthly credits before you publish.
5. Continue with [unit 18: DLP and governance basics](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/), so your admin can keep the new agent under control. If you haven't built an agent yet, start with [unit 14: your first agent](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/). Track your progress on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [Build an autonomous agent with Copilot Studio triggers, step by step](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/) · Podcast: [The autonomous agent Excel hack with Power Automate](https://www.m365.fm/show/episodes/autonomous-agent-excel-hack-power-automate/) · [Autonomous agents: productivity hack or admin nightmare?](https://www.m365.fm/show/episodes/autonomous-agents-productivity-hack-or-admin-nightmare/) · Glossary: [autonomous agent](https://www.m365.fm/entity/autonomous-agent/), [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), [generative orchestration](https://www.m365.fm/entity/generative-orchestration/), [persona](https://www.m365.fm/entity/persona/), [Copilot Credits](https://www.m365.fm/entity/copilot-credits/), [service account](https://www.m365.fm/entity/service-account/), [least privilege](https://www.m365.fm/entity/least-privilege/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026 and marked (S) = opened and checked by this author today with WebFetch.

1. Event trigger overview (Copilot Studio; last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about (S)
2. Add an event trigger (Copilot Studio; last updated September 9, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/authoring-trigger-event (S)
3. Autonomous agents guidance (Copilot Studio; last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/autonomous-agents (S)
4. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
5. Configure data policies for agents (Copilot Studio; last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention (S)
6. Microsoft Copilot Studio pricing. microsoft.com. https://www.microsoft.com/en-us/copilot/pricing/copilot-studio (S)
7. Licensing for agents in Copilot Studio (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing (S)
8. Create a custom agent from an agent template (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/template-fundamentals (S, Round B)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 17 "Autonomous agents and real use cases". Videos: ifcqYOHpbGk "Autonomous AI Agent in Copilot Studio for Excel RFIs" and _8Z08rTFIyc "Do You Need a Copilot Studio Agent? Personas and Use Cases". English summaries and German transcripts reviewed.
- Video flags: ifcqYOHpbGk starts the agent only from a Power Automate flow; current Copilot Studio also offers event triggers directly (explained). It promises a working process "in 20 minutes" (not repeated). _8Z08rTFIyc cites unnamed adoption studies on lower use after six months without personalization (not repeated, unverified). It uses "copilot" and "agent" interchangeably; the article says "agent".
- Boundaries: first agent build (unit 14), Agent Builder (unit 15), agent vs flow decision (unit 16), data policies (unit 18) only linked. Approvals, RFI actions in agent flows and ALM belong to the sister course.
- Source status: all sources opened with WebFetch on December 4, 2026. The pay-as-you-go price per credit is not stated on [6] or [7] (it links to Azure pricing), so the article gives no per-credit price.
- Volatile: credit rates [4], pack price [6], trigger UI names [2], data policy connector names [5]. Recheck monthly.
- Not from a source: the "do you need an agent" test table, the persona cards, the scoring sheet and its scores, the example table (built on documented trigger types), the RFI steps beyond the video, the cost table (calculated from [4]), the rollout steps (video advice aligned with [3]), the common mistakes.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts, the autonomous agents section of the m365.fm Copilot Studio guide (re-verified against the sources below) and the sources above.
- Internal links checked in repo data: course page (3x), units 16 and 18 (prev/next), units 14 and 15 (slug list); blog post build-autonomous-agent-copilot-studio-triggers-step-by-step (data/sidebar_related.json, blog:mirko-p); episodes autonomous-agent-excel-hack-power-automate and autonomous-agents-productivity-hack-or-admin-nightmare (e: keys); entities autonomous-agent, copilot-studio, generative-orchestration, persona, copilot-credits, service-account, least-privilege, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Actual word count (wc -w, H1 to end of conclusion): 3,985.
- Open: none blocking. Recheck credit rates and pack price before each release.

### Round A: fact check 2026-12-04

- Reopened [5] with WebFetch (last updated October 22, 2026): blocking the "Microsoft Copilot Studio" connector prevents event triggers and automated evaluations with authenticated accounts; added the evaluations detail. Data policy enforcement for agents applies to all tenants.
- Reopened [4] with WebFetch (last updated November 24, 2026): rates 2 (generative answer), 5 (agent action), 13 per 100 agent flow actions, and the autonomous-run charge confirmed.
- Naming conflict: Power Platform connector classification (ms.date November 18, 2026) lists a "Microsoft Copilot Studio" connector as unblockable, while [5] and the ACP page treat it as a blockable virtual connector. Kept [5]; pointer to unit 18, which states the catch.
- Actual word count after Round A (wc -w, H1 to end of conclusion): 4003.
- Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: the short answer described traits but named no examples; added four concrete examples before the first H2. Meta title 48, description 145 characters. Keyword in H1, intro and two H2s. Course page 2x, prev/next (units 16, 18) correct. FAQ 7 questions.
- Expert: added Microsoft's Copilot Studio agent templates (Agents page > Start with an agent template; six named templates, none autonomous, user responsible for assessing them) from new source [8], opened with WebFetch. Daily status brief row no longer called "read-only", since it posts to Teams.
- Actual word count after Round B (H1 to end of conclusion): 4,106.
- Open: none.
