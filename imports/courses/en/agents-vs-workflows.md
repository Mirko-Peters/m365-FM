# SEO metadata

| Field | Value |
|---|---|
| Meta title | Agents vs Workflows: Agent, Flow or Workflows Agent? (52 characters) |
| Meta description | When to use a Copilot Studio agent, a Power Automate flow or the Workflows agent in Copilot. Decision table, hybrid pattern and examples, Dec 2026. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/` |
| Main keyword | agents vs workflows |
| Search intent | Decision: "My process needs automating. Should I build an AI agent, a Power Automate flow, or ask the Workflows agent in Copilot?" Audience: business users and new makers who know what a flow and an agent are but not when to use which |
| Secondary keywords | Copilot Studio agent vs Power Automate, AI agent vs workflow automation, Workflows agent in Microsoft 365 Copilot, Workflows agent vs Power Automate, agent flows, deterministic vs generative, hybrid agent and flow, generative orchestration |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4084 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI agents vs workflows Copilot Studio agent vs Power Automate flow when to use". The first page holds a Microsoft Copilot blog post on combining agents and workflows in Copilot Studio, Microsoft's agentic automation adoption guide (PDF), the Learn training unit "Describe agent flows", the Copilot Studio flows FAQ and overview, two Petri articles ("Copilot Agents vs Power Automate", "Not Every Workflow Needs an Agent"), an AvePoint blog post, a DEV Community post and a Tech Community thread "Agent vs workflow in Copilot Studio: which one do I actually need?".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft blog and adoption guide | 1,200 to 5,000 | official vision of agents plus workflows | product marketing; no simple beginner test, no Workflows agent limits |
| Learn flows overview, FAQ, training unit | 500 to 1,200 | exact behavior and billing of agent flows | one product per page; no side-by-side decision |
| Petri, AvePoint, DEV Community | 1,000 to 2,000 | readable comparisons | mostly two-way (agent vs flow); the Workflows agent in Copilot is missing or outdated |
| Tech Community thread | 400 to 900 | the real beginner question | answers are short and partly contradict each other |

**Gaps this article fills:** Few pages put all three options next to each other: a Copilot Studio agent, a Power Automate flow and the Workflows agent in Microsoft 365 Copilot. None gives a beginner a five-question test. This article adds that test, a decision table, the "agents think, flows act" hybrid pattern with a worked example, the current Workflows agent limits (Frontier, English only, no sharing) and the licensing basics as of December 2026. Agent Builder is unit 15; autonomous agents are unit 17.

---

# Agents vs Workflows: When to Use an Agent, a Flow or the Workflows Agent

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Use a workflow (a Power Automate flow or a Copilot Studio agent flow) when the steps are known and must run the same way every time: "The same input always produces the same output" [2]. Use an agent when the input is messy and the right next step depends on what the request says. Use the Workflows agent in Microsoft 365 Copilot to describe a small personal Microsoft 365 automation in plain English, as long as your tenant is in the Frontier program [1]. Most real processes combine them: the agent decides, the flow executes.

> **Key takeaways**
> - Workflows follow a fixed path of trigger, conditions and actions. They are predictable and easy to audit [2][3].
> - Agents work from a goal and instructions. In Copilot Studio the runtime decides at run time which model calls, knowledge and tools to use, so results can vary [7][9].
> - The Workflows agent builds a workflow from natural language for Outlook, Teams, SharePoint, Planner and Approvals. As of December 2026 it is a Frontier feature, English only, and its workflows cannot be shared [1].
> - The hybrid pattern is the default for business processes: an agent understands the request and calls a deterministic flow to do the work [2][4].
> - Licensing follows the tool: Power Automate per user or per flow, Copilot Studio agent flows in Copilot Credits [2][5][10].

> **About this unit:** This is unit 16 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Agent Builder in Microsoft 365 Copilot](https://www.m365.fm/learn/course/power-platform-foundations/agent-builder-vs-copilot-studio/). This unit helps you choose the right kind of automation. The next unit builds [an autonomous agent and checks whether you need one](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/).

## Why agents are not just smarter workflows

Both videos in this unit start from the same misunderstanding. People see an AI agent and think it is a Power Automate flow with a chat window on top. It is not. They are two different kinds of automation.

A **workflow** is a recipe. A trigger starts it, for example "a new email arrives". Then it runs conditions and actions in the order you defined. Power Automate calls these cloud flows: automated, instant or scheduled [3]. Copilot Studio has the same idea under the name agent flows, and Microsoft describes them clearly: "Agent flows are deterministic. They execute actions or tasks following a rule-based path. The same input always produces the same output, making them reliable and predictable" [2].

An **agent** is closer to a new colleague with a job description. You give it a goal, instructions, knowledge and tools. It reads the request and decides what to do next. In Copilot Studio, the agent's runtime decides when to call the model and which tools to call [7], and generative orchestration selects among its knowledge sources [9]. Microsoft's training material describes Copilot Studio agents as assistants that "not only answer questions but also complete business processes and transactions" [6].

The first video uses a good picture: a workflow plays from written sheet music, an agent improvises. Both make music. You would not want improvisation in your payroll run, and you would not want sheet music for a customer who writes a confusing email.

### Two meanings of "orchestration"

The word confuses many beginners because both tools use it.

- In **Power Automate**, orchestration means you arrange steps in a fixed order. The orchestration is static and visible in the designer.
- In **Copilot Studio**, orchestration means the agent's runtime decides at run time which tool or topic to call. Microsoft calls the runtime a harness: it decides "when to call the model, what components to send it" and which tools to call [7].

So when someone says "the agent orchestrates the process", ask which kind they mean. The answer decides how you test, audit and pay for it.

## The three options side by side

As of December 2026, a beginner meets three ways to automate work in Microsoft 365 and the Power Platform. (Copilot Studio has a fourth, its own Workflows page on the Microsoft Copilot harness [8]. That is a maker tool covered in the sister course; this unit treats it as part of Copilot Studio.)

| | Power Automate flow (or agent flow) | Copilot Studio agent | Workflows agent in Microsoft 365 Copilot |
|---|---|---|---|
| How you build it | Designer: trigger, conditions, actions [3] | Instructions, knowledge, tools, topics | Describe the task in chat [1] |
| Behavior | Deterministic; same input, same output [2] | Decides at run time; results can vary [7][9] | Builds a fixed workflow from your words; review before use [1] |
| Best input | Structured: a form, a list item, a status change | Messy: free text, questions, documents | Your own routine in Microsoft 365 |
| Connectors | Standard, premium and custom, by license [5] | Connectors, flows and tools added in Copilot Studio | Limited Microsoft 365 set; no custom or non-Microsoft connectors [1] |
| Sharing | Co-owners, run-only users, solutions | Channels such as Teams, Copilot, websites [6] | Workflows can't be shared [1] |
| Audit | Run history per step | Conversation transcripts and activity | Activity page per run [1] |
| Status | Generally available | Generally available | Frontier (early access), English only [1] |

## Where workflows win

Workflows shine when the process is already known. The second video tests five use cases and finds that Power Automate wins every time the process is long, branched or regulated. That matches what deterministic means [2].

Pick a workflow when:

- **The rules are fixed.** "If the amount is over 5,000 euros, the finance lead approves." No judgment needed.
- **The data is structured.** A form submission, a SharePoint list item, a Dataverse row.
- **You need proof.** Auditors want to see the same steps every time, with a run history.
- **It runs a lot.** Thousands of runs per month with no chat interface. The video calls these "headless" flows.
- **It runs long.** Multi-day approvals with reminders, escalations and service levels.
- **Failure must be handled exactly.** "If creating the account fails, remove the group membership." Unit 10 covers [flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/), including run history and error handling.

Typical examples: monthly report distribution, new-hire account setup, invoice routing by amount, syncing a list to Planner, archiving files after a project ends.

## Where agents win

Agents shine when the input is unpredictable and the next step depends on understanding it.

Pick an agent when:

- **The request is free text.** "Hi, my laptop is slow since the update and the VPN drops sometimes, can someone look?"
- **The answer lives in documents.** Policies, manuals, past tickets.
- **The path depends on the content.** One request needs a ticket, another needs a link to a guide, a third needs a human.
- **People want to talk.** Employees ask follow-up questions instead of filling in a form.
- **Many small variations exist.** Writing a flow branch for each would take months.

The first video's insurance example shows the strength and the risk at once. When a damage description was vague, the agent handed the case to a human instead of guessing. That is the right behavior, but it does not happen by itself. You design it with instructions and test it.

**The cost of flexibility.** An agent can misread a request. It can pick a different tool than you expected. Plan for supervision: review conversations, check which tools ran and give people a clear way to escalate. The video calls Microsoft's monitoring view the "agent feed". We could not confirm that name for Copilot Studio in the pages I checked, so look for the analytics and activity views in your version.

## The Workflows agent in Microsoft 365 Copilot

The Workflows agent is the newest of the three. Microsoft describes it as "an agent in Microsoft Copilot that helps you automate work across Microsoft 365 using natural language" [1]. You describe a task. It builds a workflow from supported Microsoft 365 services, runs it on a schedule or on an event, and can collect input through adaptive cards in Teams [1].

### How to open it

Sign in to Microsoft Copilot, select **Agents** in the left pane and choose **Workflows Agent (Frontier)**. If it is missing, add it from the Agent Store [1].

### What it can use (as of December 2026)

The support page lists these building blocks [1]:

| Service | Actions |
|---|---|
| Built-in | Recurrence, AI actions |
| Microsoft Copilot | Prompt Copilot |
| Outlook | Find a meeting time, get emails, get events, create event, send an email, save a draft, reply, create contact |
| Teams | Post adaptive card, post message, create a chat |
| SharePoint | Add item, list item, delete item |
| Planner | List my tasks |
| Approvals | Create approval, wait for response |
| Office 365 Users | Get profile, get manager |
| Dataverse (AIB) | AI Prompt |

That is enough for many personal routines, and nothing beyond Microsoft 365.

### Limits to know

From the support page [1]:

- You must be part of the **Frontier** program. The page says it is rolling out to Frontier early access, starting with the United States in English, and that "Expanded access is coming soon."
- Workflows **can't be shared**.
- Only a **limited set of Microsoft 365 connectors**. No non-Microsoft and no custom connectors.
- It **can't fix errors** in existing workflows automatically.
- It may pick the **wrong site or channel** "if the names are ambiguous or similar."
- **English only.**
- Microsoft's own advice: "Always review and test AI-generated workflows before using them in production."

### Where the workflows live

Workflows from the agent are stored in a special Microsoft Copilot workflows environment in or near your tenant's default region [11]. Admins see them in Power Platform admin center inventory [1]. Tenant-level and environment-level DLP policies don't apply to this environment. It has a fixed DLP policy instead: all connectors are blocked except Teams, Outlook, Planner, Approvals, SharePoint, AI action and AI prompt, and Microsoft Copilot actions. Admins cannot apply their own policy to it [11]. The support page also lists these connectors as DLP requirements [1]; the environment page makes clear that the fixed policy, not your tenant policy, governs it [11]. The environment is created automatically on first use, one per tenant, and cannot be deleted [11].

Admins control access in the Microsoft 365 admin center under **Copilot > Settings > Agents** and **Copilot > Agents** [1].

### Test and manage

After saving, Copilot asks you to test in chat, or you select **Test** on the workflow page. The **Activity** page shows each trigger and action with success or failure. You can turn a workflow off from its menu, which pauses it. Deleting is permanent [1].

### What the video says that you should check

The second video was recorded with the Frontier version. Three points need care:

- It says the agent works within a **100-second window** for responses from external actions. The support page states no time limits [1]. The figure matches Copilot Studio, where an agent flow used as a tool must respond "within the 100-second action limit" [12]; for the Workflows agent, treat it as the video's observation.
- It says the agent uses **message-based** billing. Copilot Studio now bills in Copilot Credits [10], and the support page does not state a price for the Workflows agent [1].
- It says your **DLP policies apply**. Microsoft says tenant and environment DLP policies don't apply to the workflows environment, which has its own fixed policy [11].

**Verdict for beginners:** the Workflows agent is a good tool for your own small routines. It is not a platform for a team process that others depend on, because nobody else can see, share or take over the workflow.

## Ten everyday cases, sorted

Before the formal test, here is how typical beginner requests sort out. The reasoning matters more than the label.

| Request | Best fit | Why |
|---|---|---|
| "Send me a Teams message every Monday with my Planner tasks" | Workflows agent | Personal, Microsoft 365 only, low risk [1] |
| "Save every email attachment from a supplier to SharePoint" | Power Automate flow | Fixed trigger and action; runs often |
| "Route purchase requests by amount to the right approver" | Power Automate flow | Fixed rule, needs audit and approvals |
| "Answer staff questions about the expense policy" | Agent (Agent Builder or Copilot Studio) | Free-text questions, answer in documents |
| "Read support emails, decide the category and create a ticket" | Hybrid | Agent classifies, flow creates the ticket [2] |
| "Onboard a new hire: accounts, groups, mailbox, checklist" | Power Automate flow | Many systems, exact order, rollback on errors |
| "Summarize yesterday's customer emails into one note for me" | Workflows agent or Copilot prompt | Personal, uses AI actions [1] |
| "Help employees request equipment in their own words" | Hybrid | Conversation in the agent, approval in the flow |
| "Check every new contract against our standard clauses" | Agent with a flow trigger | Judgment on documents; the flow starts it and stores the result [4] |
| "Copy a list to another list every night" | Power Automate flow | No judgment at all |

If you are unsure, start with the simplest option that works and add an agent only where people struggle with fixed forms.

## A five-question test

Answer these questions for your process. Stop at the first clear answer.

1. **Does the process need judgment about free text or documents?**
   No: go to 2. Yes: you need an agent, probably with a flow behind it (go to 4).
2. **Is it only for you and only in Outlook, Teams, SharePoint, Planner or Approvals?**
   Yes, and your tenant has Frontier: try the Workflows agent. Otherwise: go to 3.
3. **Must it run the same way every time, for many people, with proof?**
   Yes: build a Power Automate flow (or an agent flow in Copilot Studio). [Unit 2](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/) shows your first flow.
4. **Does the agent only answer, or must it change something?**
   Only answer: an Agent Builder or Copilot Studio agent with knowledge is enough. Change something: agent plus flow (hybrid).
5. **Would a wrong action be expensive or hard to undo?**
   Yes: keep that step in a deterministic flow, add an approval, and let the agent only prepare the request.

## The hybrid model: agents think, flows act

The first video ends with the pattern that most teams adopt: **the agent thinks, the flow acts.** Microsoft's products are built for exactly this split.

- In Copilot Studio, agent flows with the trigger **When an agent calls the flow** "can be added as tools in agents" [2]. The agent decides when to call the flow. The flow does the work the same way every time.
- In the other direction, a Power Automate cloud flow can call a Copilot Studio agent with the **Execute Agent and wait** action of the Microsoft Copilot Studio connector, and use the agent's answer in later steps [4]. This works for agents on the standard harness. Agents on the Microsoft Copilot harness are called from a Copilot Studio workflow instead [4].

Why the split works:

| Job | Who does it | Why |
|---|---|---|
| Understand the request | Agent | Free text, context, follow-up questions |
| Find the policy or past case | Agent | Knowledge and search |
| Decide which process applies | Agent, within instructions | Many variations |
| Create the ticket, send the approval, update the record | Flow | Same steps, same result, run history [2] |
| Approve money, access or contracts | Human, through an approval in the flow | Accountability |

### Worked example: IT equipment requests

**Today:** employees email the IT team. One person reads every mail, checks the equipment policy and creates a request in a SharePoint list. Approvals go by email.

**Option A, flow only.** A Microsoft Forms form with fixed fields starts a Power Automate flow. The flow adds the list item, sends an approval to the manager and posts the result in Teams. Reliable and cheap, but employees must use the form, and every new question still lands in the IT inbox.

**Option B, agent only.** A Copilot Studio agent answers questions about the policy and tells people what to request. It cannot place the request by itself without a tool. Helpful, but the manual work stays.

**Option C, hybrid.** The agent talks with the employee: "I need a second monitor." It checks the policy in its knowledge, asks one follow-up question (home office or desk?), and then calls an agent flow with three inputs: item, reason, location. The agent flow adds the list item, starts the manager approval and confirms in Teams. The flow is deterministic [2]. Only the conversation is flexible.

**Result:** the IT team sees clean list items instead of emails. Approvals run the same way every time and leave a run history. The agent never approves anything itself.

**Option D, personal shortcut.** An IT team member who wants a daily Teams message with yesterday's open requests can ask the Workflows agent: "Every morning at 8, list new items in the IT requests list and post a summary in my chat." That is a personal routine. It needs no maker skills, but it cannot be shared [1].

## Cost and licensing basics (as of December 2026)

The right tool can be the wrong choice if nobody pays for it. Keep these rules in mind and check prices with your admin.

**Power Automate.** Basic use is included for work or school accounts; the free license lets you create and run cloud flows "without sharing", with standard connectors only [5]. Many Microsoft 365 plans include "a limited set of Power Automate capabilities" [5]. Premium connectors need the Power Automate Premium user license or a Process license per flow, which lets the flow use premium connectors "no matter what license the owning or triggering user has" [5].

**Copilot Studio agent flows.** "Every action your agent flow executes consumes Copilot Studio capacity" [2], at 13 Copilot Credits per 100 actions [10]. Tests do not consume capacity [2]. When an agent calls the flow during the chat of a user with a Microsoft 365 Copilot license, that run is included; autonomous runs and other triggers are charged [10]. If an environment runs out of credits, new runs are blocked [2].

**Converting a cloud flow to an agent flow** moves its billing to Copilot Studio capacity. It is one-way [2]. Do it flow by flow, after a cost check, not for the whole tenant.

**Workflows agent.** The support page links access to the Frontier program and the Agent Store and states no separate price [1]. Plan it as a personal productivity tool until Microsoft publishes general availability terms.

A quick rule: **many runs, few decisions** means Power Automate. **Few runs, many decisions** means an agent, with flows for the actions.

## A refactoring plan for your existing flows

The second video ends with a plan you can reuse. Do not rebuild working automation just because agents are new.

1. **Keep** stable, high-volume flows that nobody complains about. They are cheap and proven.
2. **Add an agent in front** where people still email or chat to start the flow. The flow stays; the agent collects the inputs.
3. **Move** small personal flows to the Workflows agent only if the owner is in Frontier and nobody else depends on them.
4. **Retire** flows without an owner or a recent run. Unit 18 shows how [DLP and governance](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) help you find them.
5. **Write down** each decision with the reason and the expected cost.

## Common mistakes

- **Using an agent for a fixed rule.** "Approve if under 500 euros" needs a condition, not a language model.
- **Using a flow for free text.** Twenty branches for twenty phrasings of the same request is a sign you need an agent.
- **Letting the agent approve.** Keep approvals of money, access and contracts in a flow with a human approver.
- **Building a team process in the Workflows agent.** It cannot be shared [1]. When you leave, the process leaves with you.
- **Skipping tests because "the AI built it".** Microsoft says to review and test AI-generated workflows before production [1].
- **Ignoring ambiguous names.** Two Teams channels called "General" can send the Workflows agent's post to the wrong place [1].
- **Forgetting who pays.** One premium connector in a flow used by 20 people can mean 20 Premium licenses or one Process license [5].
- **No owner for the agent.** Agents need someone who reads conversations and fixes instructions.

## FAQ

### What is the difference between an AI agent and a workflow?

A workflow follows a fixed path: the same input always gives the same output [2]. An agent works from a goal and instructions and decides at run time which knowledge or tool to use, so results can vary [7][9].

### Should I use Copilot Studio or Power Automate?

Use Power Automate for fixed, repeatable processes with structured input. Use a Copilot Studio agent when people ask in free text or the next step depends on understanding a request. For most business processes, use both: the agent calls a flow to do the work [2][4].

### What is the Workflows agent in Microsoft 365 Copilot?

An agent in Microsoft Copilot that builds workflows from natural language across Outlook, Teams, SharePoint, Planner and Approvals. As of December 2026 it is part of the Frontier program, English only, and its workflows can't be shared [1].

### Will the Workflows agent replace Power Automate?

Not as of December 2026. It supports a small set of Microsoft 365 actions, no custom or non-Microsoft connectors and no sharing [1]. Power Automate remains the tool for team processes, premium connectors and long-running approvals [5].

### Can a Power Automate flow call a Copilot Studio agent?

Yes. Use the **Execute Agent and wait** action of the Microsoft Copilot Studio connector for agents on the standard harness. Agents on the Microsoft Copilot harness are called from a Copilot Studio workflow instead [4].

### Are agent flows the same as Power Automate flows?

They use the same designer idea and are both deterministic, but agent flows live in Copilot Studio and are billed in Copilot Credits per action. You can convert a cloud flow to an agent flow, but not back [2][10].

### Do agents cost more than flows?

It depends on volume. Agent flows cost 13 Copilot Credits per 100 actions [10]; Power Automate is licensed per user or per flow [5]. High-volume flows with many actions are usually cheaper in Power Automate. Run the numbers per flow.

## Conclusion and next steps

Agents and workflows solve different problems. A workflow is a reliable recipe for known steps. An agent is a flexible helper for messy requests. The Workflows agent in Copilot is a quick way to automate your own Microsoft 365 routines, with clear limits while it is in Frontier. The strongest design for business processes is the hybrid: the agent understands and decides, the flow acts and leaves a record, and a human approves what matters.

Your next steps:

1. List three processes you want to automate.
2. Run each through the five-question test above.
3. For one fixed process, build a flow, starting from [unit 2](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).
4. For one free-text process, sketch the hybrid: which part the agent handles, which flow it calls, where a human approves.
5. If your tenant is in Frontier, try the Workflows agent for one personal routine and check its Activity page after a week.

Continue with unit 17 on [autonomous agents and real use cases](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/), which also asks whether you need an agent at all. If you want to build in Copilot Studio first, go back to [unit 14](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/). For a deeper cost comparison, read our post [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/) and the glossary entries [Workflows agent](https://www.m365.fm/entity/workflows-agent/), [agent flows](https://www.m365.fm/entity/agent-flows/), [generative orchestration](https://www.m365.fm/entity/generative-orchestration/) and [Power Automate](https://www.m365.fm/entity/power-automate/). All units are on the [Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because the shared WebFetch budget was exhausted; the date is the page's `ms.date`. Sources [7] to [10], first reused from the m365.fm "Copilot Studio guide", were reopened in the fact-check round on December 4, 2026. Dates are the "last updated" dates shown on the pages.

1. Get started with Workflows in Microsoft Copilot (last updated April 2026). Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-workflows-in-microsoft-365-copilot (S)
2. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
3. Overview of cloud flows (ms.date July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/overview-cloud (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/overview-cloud.md)
4. Call Microsoft Copilot Studio agents from Power Automate (ms.date August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/call-copilot-studio-agent (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/call-copilot-studio-agent.md)
5. Types of Power Automate licenses (ms.date September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/admin/power-automate-licensing/types.md)
6. Examine the tools used to create agents (training module unit, updated October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/scale-work-creating-ai-agents/2-examine-tools-create-agents (S)
7. Harnesses in Copilot Studio (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview (S)
8. Workflows overview (Copilot Studio, Microsoft Copilot harness; last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-za/microsoft-copilot-studio/workflows-experience/flows-overview (S)
9. Knowledge sources overview (Copilot Studio; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (S)
10. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
11. Microsoft 365 Copilot workflows environment for Workflows agents (last updated September 1, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/workflows-environment-workflows-agents (S)
12. Create an agent flow as a tool (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow-create (S, opened December 4, 2026 during the Power Platform Developer Advanced fact check)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 16 "Agents or flows?". Videos: xgTJs5agyBM "Copilot Studio Agents vs Power Automate Workflows Explained" and eHZda1_o1ds "Workflows Agent vs Power Automate: Which to Use" (German transcripts and English summaries reviewed).
- Video flags (all stated in the text): "100-second window" not in [1]; "message-based" billing now Copilot Credits [10], no Workflows agent price in [1]; "DLP applies" contradicted by [11] (fixed DLP policy, tenant policies don't apply); "agent feed" not confirmed for Copilot Studio in the pages checked. Not repeated: the first video's claim that transcripts train the next generation of reasoning (no source) and roadmap items (multi-agent coordination, SAP/ServiceNow calls from the Workflows agent).
- [1] says Workflows is rolling out to Frontier early access for Microsoft 365 Personal, Family, Premium and Pro plans and that Microsoft Copilot license holders add it from the Agent Store. The text only says "Frontier, starting with the United States in English" to avoid misreading consumer plan names. Recheck when Microsoft announces GA.
- Boundaries: Agent Builder (unit 15), first agent (unit 14), autonomous agents and event triggers (unit 17), DLP (unit 18), reliable flows (unit 10) only linked. Copilot Studio's own Workflows page (Microsoft Copilot harness) only mentioned; it belongs to the sister course.
- Not from a source: the five-question test, the IT equipment example, the refactoring plan wording (adapted from the second video), "many runs, few decisions" rule and the common mistakes (our guidance).
- Sources [7] to [10] reopened in Round A; the "choose by descriptions" wording was replaced because [9] does not state it. Also open the Microsoft blog "Automate business processes with agents plus workflows in Microsoft Copilot Studio" (found by search, not opened).
- Volatile: Workflows agent status and limits [1], Copilot Credit rates [10], Power Automate license rules [5]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summaries and German transcripts, the unit 17 and 18 sections of `copilot-studio-guide.md` (re-verified where marked S) and sources [1] to [6], opened today.
- Internal links checked: course page (About box plus once in the conclusion), units 2, 10, 14, 15, 17, 18 (slug list). Entities workflows-agent, agent-flows, generative-orchestration, power-automate, mirko-peters (data/entities.json). Blog post copilot-studio-agent-flows-vs-power-automate-cloud-flows (listed in data/sidebar_related.json as blog:mirko-p/...).
- WebFetch budget ran out (hourly limit); [3] to [5] read via raw.githubusercontent.com/MicrosoftDocs; [7] to [10] reused (R).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4032.

### Round A: fact check 2026-12-04

- Reopened [1] (support page, last updated April 2026), [7] to [10] on Learn; [3] to [5] rechecked from their GitHub sources. Confirmed: Frontier, English only, no sharing, connector list, no price, no time limit stated [1]; 13 Copilot Credits per 100 agent flow actions, included only for "When an agent calls the flow" runs of a Microsoft 365 Copilot user, autonomous runs charged [10]; Execute Agent and wait for standard harness agents only [4]; Power Automate license wording [5].
- Resolved the DLP contradiction with [11] (new): tenant and environment DLP policies don't apply; the workflows environment has a fixed policy that allows only the Workflows connectors; admins cannot change it. Text and video flag updated.
- Corrected: "choose topics, knowledge and tools by their descriptions" is not stated in [9]; reworded to what [7] and [9] say.
- Open: 100-second window stays flagged as the video's observation; no Workflows agent price published.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the decision before the first H2; keyword in H1, intro and an H2; meta title character count corrected to 52, description to 147; course page linked 2x; prev (unit 15) and next (unit 17) links correct.
- First person changed to "we". No wrong statements found; the three-option table and five-question test do not repeat units 14 and 15.
- Word count (`wc -w`, H1 to end of conclusion): 4084.

### Consistency fix 2026-12-04

- Added [12]: the Copilot Studio tool page states a 100-second action limit for agent flows used as tools. One line in the video check now cites it; for the Workflows agent itself the figure stays unconfirmed.
