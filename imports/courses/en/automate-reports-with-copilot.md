# SEO metadata

| Field | Value |
|---|---|
| Meta title | Automate Reports with Copilot: Tasks, Planner, Flows (52 characters) |
| Meta description | Automate recurring reports and tasks with Copilot: scheduled tasks, Planner Agent status reports, Copilot Studio agent flows and when to use each. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/` |
| Main keyword | automate reports with Copilot |
| Search intent | Practical: "How do I get Copilot to produce my weekly report or keep my tasks up to date without doing it by hand, and which tool do I use?" Audience: team leads, project managers, assistants, Copilot champions, Power Platform makers |
| Secondary keywords | Copilot scheduled tasks, Copilot scheduled prompts, Planner Agent status report, Copilot Studio Planner agent, agent flows, Copilot actions, automate Planner with Copilot, Copilot weekly report |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,341 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "automate recurring reports with Microsoft 365 Copilot scheduled prompts Planner agent" and related terms. Microsoft Support ranks first with "Generate automatic status reports with Planner Agent" and "Schedule your most used Copilot prompts". A Tech Community post from 2025 and a few training sites follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Generate automatic status reports with Planner Agent" | 700 | exact steps, report options, 10-task minimum, license | Planner only; no scheduling; contradicts the Planner Agent overview on premium plans |
| support.microsoft.com "Schedule your most used Copilot prompts" (updated November 18, 2026) | 500 | rename to Scheduled tasks, Task Hub, management actions | no prompt examples, no guidance on when a schedule is the wrong tool |
| leadwithai.co "Copilot scheduled prompts" (November 14, 2026) | 1,000 | use cases, prompt template, IT and legal questions | claims Teams and Outlook support that Microsoft's page excludes for the initial release; no Planner Agent, no agent flows, no cost model |
| techcommunity.microsoft.com "Automate your workflows with scheduled prompts" (2025) | 800 | early walkthrough | outdated name and screens |

**Gaps this article fills:** No ranking page compares the options for recurring work. This article sorts them from light to heavy (scheduled task, Planner Agent, agent flow, Copilot Studio agent with tools, Cowork), with requirements and cost models as of December 2026. It adds prompt templates for recurring reports, the exact Planner status report steps, the cost and approval rules of agent flows, two lessons from building a Planner agent with tools, an automation checklist and two worked examples. Cowork itself is left to the unit 15 article; SharePoint agents to unit 13.

---

# Automate Reports with Copilot: Scheduled Tasks, Planner Agent and Agent Flows

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To automate reports with Copilot, start with the lightest tool that works. A scheduled task reruns a Copilot Chat prompt on a schedule [1]. The Planner Agent creates and updates tasks and writes status reports for shared plans [2][3]. When a process must run the same way every time, use an agent flow in Copilot Studio, which is deterministic and billed per action [4]. Add a human approval before anything that sends, deletes or pays.

> **Key takeaways**
> - "Scheduled prompts will now be called Scheduled tasks." You manage them in Task Hub. They need a Microsoft Copilot license and run from Copilot Chat on web and desktop only in the initial release [1].
> - The Planner Agent answers questions, creates and updates tasks and writes status reports. Its edits are limited to six fields as of December 2026 [2].
> - Planner status reports need a plan shared with a Microsoft 365 Group, at least 10 tasks and a Copilot license to generate [3].
> - Agent flows "are deterministic": same input, same output. Every action consumes Copilot Studio capacity, and new runs are blocked when an environment has no Copilot Credits [4].
> - An action changes something; an answer does not. That is why approvals matter more than any feature list.
> - The "Copilot Actions" from Ignite 2024 and "Copilot plugins" in this unit's videos are older names. Today you use scheduled tasks, Cowork and declarative agents with actions.

> **About this unit:** This is unit 14 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows which tool automates which recurring report or task. The previous unit covers [SharePoint agents](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/). The next unit shows [Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/).

## Answers versus actions: the idea behind this unit

One of this unit's videos makes a distinction that is worth more than any feature list. A chatbot produces text. An action changes something.

Ask Copilot to summarize a long email thread and you get text back. If the text is wrong, you fix it and nothing in the world has changed. Ask Copilot to update a customer record, move a task or send an invitation, and a colleague will see the result tomorrow morning. A wrong draft costs 30 seconds. A wrong deletion may cost something you cannot get back.

The chatbot-versus-agent difference itself is covered in [unit 11](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/). For recurring reports and tasks, it gives a simple rule:

| Type of automation | Risk if wrong | Control |
|---|---|---|
| Recurring summary you read yourself | Low: you read and correct it | Check sources now and then |
| Report that goes to others | Medium: wrong facts spread | Human review before sending |
| Task or record updates | Medium to high: data changes | Limited fields, logging, owner |
| Send, delete, pay, approve | High | Human approval step, every time |

Keep this table in mind for the rest of the article. Every tool below sits somewhere on it.

## Pick the lightest tool that works

Not every recurring job needs a custom agent. Sort the options from light to heavy and stop at the first one that does the job.

| Need | Tool | What it does | Requirements (as of December 2026) |
|---|---|---|---|
| Same prompt every Monday | **Scheduled task** in Copilot Chat | Reruns a saved prompt on a schedule; managed in Task Hub [1] | Microsoft Copilot license; Copilot Chat on web and desktop [1] |
| Tasks, plans and status reports in Planner | **Planner Agent** | Answers questions, creates and updates tasks, writes status reports [2][3] | Copilot license to generate reports; shared plan with 10+ tasks [3] |
| A fixed, rule-based process | **Agent flow** in Copilot Studio | Trigger plus actions; deterministic [4] | Copilot Studio capacity in Copilot Credits [4] |
| A team helper that writes to other systems | **Copilot Studio agent with tools** | Agent with instructions, knowledge and actions [7] | Copilot Studio licensing |
| A multi-step job across apps that ends in an action | **Cowork** (scheduled or event-driven) | Plans and carries out tasks; asks before sensitive actions [6] | See the [unit 15 article](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/) |

Two questions decide most cases:

1. **Does the result only need to be read, or must something change?** Reading points to a scheduled task. Changing tasks points to the Planner Agent. Changing other systems points to an agent flow or a Copilot Studio agent.
2. **Must the path be the same every time?** If an auditor will ask "what exactly happens?", use an agent flow. If the job needs judgment, use an agent and add approvals.

## Scheduled tasks: recurring reports in Copilot Chat

Scheduled tasks are the simplest way to automate a report with Copilot. Microsoft renamed the feature: "Scheduled prompts will now be called Scheduled tasks" [1].

### How to create one

1. Open Copilot Chat on the web or in the desktop app and sign in with your work account [1].
2. Use one of three ways [1]:
   - Hover over a prompt you already ran, select **Schedule this**, choose when and how often it runs, and select **Save**.
   - Create a scheduled task directly in Copilot Chat.
   - Create a scheduled task from Task Hub.
3. Results appear in the **Chats** section on the left. Scheduled tasks are shown in bold with an icon in front [1].

### How to manage them

Select the Task icon in the left sidebar header, then the **Scheduled** tab [1]:

- **Run now** runs an active task immediately.
- **Edit Schedule** changes the prompt or its timing.
- **Pause** stops a task; it moves to the **Inactive** section.
- **Delete** removes it for good. Deleted tasks do not appear under Inactive.

### Limits as of December 2026

- A Microsoft Copilot license is required [1].
- "Microsoft Teams, Microsoft Outlook, and mobile are not included in this initial release" [1]. Some third-party guides say otherwise. Trust the Microsoft page and test in your tenant.
- Microsoft's page does not state a maximum number of tasks or a notification option [1]. The result waits in Chats until you open it.

### Prompt templates for recurring reports

A scheduled task is only as good as its prompt. A recurring prompt needs a fixed time window, a fixed format and a clear source. Five templates that work:

- **Monday 8 am, action items:** "Summarize open action items from last week's meetings where I am the owner. Table: item, meeting, due date. Sort by due date."
- **Friday 2 pm, open loops:** "List emails I sent this week that have no reply yet, grouped by person. Skip newsletters and automatic replies."
- **Daily 9 am, channel digest:** "Summarize new posts in the channels Sales Updates and Product News since yesterday 9 am. Three bullets per channel. Link each post."
- **Thursday 4 pm, weekly report draft:** "Draft my weekly report from my sent emails, meetings and the files I edited this week. Sections: Done, In progress, Blocked. Max 200 words. Mark every item you are unsure about with (check)."
- **Monthly, first workday:** "List decisions recorded in the meeting notes of the Website Relaunch team last month, with date and link."

The "(check)" marker in the fourth template is a cheap safety net. It makes uncertainty visible before the report goes out.

**When a scheduled task is the wrong tool.** A scheduled task reads and writes text for you. It does not send the report, update a plan or change a record. If the job ends in "and then send it to the team", you either send it yourself after review, or you need Cowork or an agent flow.

**About the videos.** The video "Microsoft Copilot Actions: How They Actually Work (Ignite 2024)" explains the "set and forget" recurring prompts Microsoft announced at Ignite in November 2024. The concept is valid. The name is history: the closest current features are scheduled tasks for recurring prompts and Cowork for multi-step work with approvals [1][6]. The video's warning still holds that an approval prompt does not guarantee Copilot picked the right record.

## The Planner Agent: tasks and status reports

The Planner Agent "helps you ask questions about your work, create and update tasks and plans, and create status reports" [2]. You use it in the Microsoft 365 Copilot app [2].

### What it can do as of December 2026

- **Answer questions** about your tasks and plans.
- **Create and update tasks.** Editing is "currently limited to the following fields: Name, Progress, Due date, Start date, Priority, Plan name" [2]. Assignments, checklists and notes are not on that list.
- **Task catch-up.** It identifies "work you may have missed." You run it on demand or on a schedule, and you review each suggested task before it is saved to Planner [2].
- **Status reports** for shared plans [2][3].

**Prompts that work with the Planner Agent:**

- "Which tasks in the Website Relaunch plan are overdue, and who owns them?"
- "Create a task 'Review vendor contract' in the Legal plan, due Friday, priority Important."
- "Move the due date of all 'Design review' tasks in the Website Relaunch plan by one week."
- "Draft a status report for the Website Relaunch plan for my manager."

Planner's priority values are Urgent, Important, Medium and Low [11]. Use these words in prompts, not "high".

### Generate a status report step by step

Microsoft documents automatic status reports in the Planner app in Teams [3]:

1. **Prepare the plan.** It must be shared with a Microsoft 365 Group and have at least 10 tasks [3].
2. **Open the Reports tab.** If you do not see it, check the overflow menu (three dots) [3].
3. **Select Get Started** on the banner and pick a period: last week, last two weeks, last month or last quarter [3].
4. **Optional: Show more options.** Choose sections such as Executive Summary, Risks and Blockers and Achievements, add instructions ("Add a progress section and break it down by buckets") and choose a length: Concise, Standard or Detailed [3].
5. **Select Generate report.** It can take several minutes. You can leave the page and come back [3].
6. **Edit.** The report opens in a Loop canvas where you can edit it before you share it [3].
7. **Share.** Reports are stored in a SharePoint folder. You can add them to a Loop workspace, copy the component into Teams, Outlook, OneNote or Word, or share the report as a SharePoint newsletter [3].

Requirements as of December 2026: generating reports needs access to the Planner Agent and a Microsoft 365 Copilot license. Users without a license can view and edit reports but cannot generate them [3]. Status reports are "not supported for named orgs," and the Planner Agent is still rolling out [3]. The report page describes on-demand generation, not a schedule [3].

**One contradiction to check.** The Planner Agent overview says status reports work with shared basic plans and "premium plans aren't currently supported in this experience" [2]. The status report page lists shared basic and premium plans [3]. Test with a premium plan in your tenant before you promise it to a project office.

For more Planner prompts, see [Copilot Prompts for Planner](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-planner-the-ultimate-guide-to-smarter-project-management/) and [Copilot To Do List for Project Managers](https://www.m365.fm/community/u/mirko-p/blog/copilot-to-do-list-planner-and-to-do-for-project-managers/) on m365.fm.

## Build a Planner agent in Copilot Studio: two lessons

The video "Automate Microsoft Planner with Copilot Studio Agent" goes one step further. It builds a Copilot Studio agent with three Planner tools: create task, list tasks and update task. The agent is then published to Microsoft 365 Copilot and Teams. People ask in plain language ("set the due date of the vendor review to Friday") instead of dragging cards.

You need this only when the Planner Agent's limits get in the way, for example when you need fields it cannot edit, fixed business rules or a team-wide helper with its own instructions. Two lessons from the build apply to every agent with tools. They are course recommendations, not Microsoft rules.

### Lesson 1: fix what the model should not guess

Hard-code the group ID and plan ID in the tool configuration instead of letting the model search for them. Every choice the model makes is a choice it can get wrong. If the agent only serves the Marketing plan, it should not be able to pick another plan at all.

The same idea applies elsewhere:

- Fix the bucket for new tasks if your process has an intake bucket.
- Fix the time zone for due dates.
- Limit update actions to the fields the process really needs.

### Lesson 2: write precise tool descriptions

The model picks a tool by its name and description. Microsoft notes for tools that come from MCP servers: "Your agent uses the tool names, descriptions, inputs, and outputs that an MCP server publishes. These details can influence how your agent behaves" [8]. The same is true for any tool you add.

| Weak description | Precise description |
|---|---|
| "Planner task" | "Creates a task in the Marketing plan with title, due date and assignee. Use only when the user asks to create a new task." |
| "Get tasks" | "Lists open tasks in the Marketing plan. Returns title, assignee, due date and progress. Use for questions about status or overdue work." |
| "Update" | "Changes the due date or progress of one existing task in the Marketing plan. Ask the user to confirm the task title first." |

Instructions describe how the agent behaves. Tool descriptions decide which action it takes. The video stresses this split, and it is the reason a well-written agent with three tools often works better than a vague one with ten.

### Power Automate or Copilot Studio?

The same video compares Power Automate and Copilot Studio. The short version: a Power Automate cloud flow is the better fit when the trigger and steps are fixed and nobody types a request. A Copilot Studio agent fits when people ask in natural language and the agent must choose the right action. Agent flows sit between the two, and they are the next section.

## Agent flows: when the path must be fixed

Copilot Studio agent flows "are deterministic. They execute actions or tasks following a rule-based path. The same input always produces the same output, making them reliable and predictable" [4].

### Triggers and building

"Triggers can be instant (manually run on demand), based on a schedule, or triggered by other events" [4]. A special trigger, **When an agent calls the flow**, lets you add a flow as a tool to an agent [4]. That combination is powerful: the agent understands the request, and the flow carries out the fixed steps.

You build agent flows in Copilot Studio in the **Designer** by dragging components onto a canvas [4]. To start, go to the **Workflows** page, select **More create options** next to **New workflow** and, under **Build with standard orchestration**, select **Agent flows** [4].

### Cost: plan with credits, not licenses

As of December 2026 [4]:

- "Every action your agent flow executes consumes Copilot Studio capacity."
- "When an environment has no Copilot Credits available, new agent flow runs are blocked until credits are available." Runs already in progress complete.
- Testing in the flow designer or the agent's test chat does not consume capacity.
- Microsoft recommends enabling pay-as-you-go billing to avoid interruptions.

A flow that runs every hour with ten actions runs 240 actions a day. Estimate before you schedule.

### Converting Power Automate cloud flows

You can convert a Power Automate cloud flow into an agent flow. "Conversion is a one-way operation. You can't reverse it because the flow's billing changes" [4]. Convert only when the flow should be billed in Copilot Studio capacity and used by agents. More detail is in [Migrating Power Automate Cloud Flows to Agent Flows](https://www.m365.fm/community/u/mirko-p/blog/migrating-power-automate-cloud-flows-to-agent-flows/) and [Copilot Studio Agent Flows vs Power Automate Cloud Flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).

### Approvals with human and AI stages

Multistage approvals in agent flows combine manual stages and AI stages [5]. In an AI stage, the model gets instructions and inputs and "produces a clear Approve or Reject decision with clear rationale" [5]. As of December 2026, "all of these capabilities are in preview," and preview features "aren't meant for production use" [5].

Microsoft adds a clear warning: exercise care with AI approvals "for highly sensitive approvals such as financial transactions, legal decisions, personnel actions, or compliance-critical processes. For these scenarios, ensure that human approval stages are reached in the flow so that humans remain in ultimate control of important decisions" [5].

A practical pattern: let an AI stage pre-check completeness (is the form filled, is the attachment there?) and keep the decision with a person.

## Project status across Microsoft 365

The video "Build a Copilot Plugin for Project Status Across Microsoft 365" solves a real problem. Project data is scattered across Planner tasks, SharePoint list approvals and Teams conversations. The video builds a "Copilot plugin" that calls Microsoft Graph and SharePoint REST APIs to answer "where are we on Project Apollo?" in one step.

**About the video.** The pattern still works. The names have changed. Today this is a declarative agent with actions that call APIs [7], built with pro-code tools such as Visual Studio Code and the Agents Toolkit, or in Copilot Studio [7]. Azure Active Directory, which the video mentions for app registration, is now Microsoft Entra ID [10]. The video's security advice is current: least-privilege scopes, OAuth 2.0, token refresh and admin consent.

Before you build such an agent, try the light combination first:

1. The Planner Agent for task status and a status report [2][3].
2. A SharePoint agent or Copilot in SharePoint on the project site for documents and decisions (see the [unit 13 article](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/)).
3. A scheduled task that pulls both into a Thursday draft [1].

Many teams find that enough. Build the custom agent when the same question costs many people time every week and the light tools cannot reach the data.

Note that Copilot in SharePoint also offers automation. Simple rules, approvals and deterministic workflows are included with the Copilot license, while "multistep, complex AI workflows, such as skills in scheduled AI automations" use Copilot Credits as of December 2026 [9].

## Worked example 1: a weekly team report in three steps

**Situation (illustrative).** A team lead spends 90 minutes every Friday writing a status email for her department head.

1. **Week 1: scheduled task.** She schedules the Thursday 4 pm template from this article [1]. On Friday she reviews the draft, fixes two "(check)" items and sends it herself. Time: 25 minutes.
2. **Week 3: Planner status report.** Her team's plan has 40 tasks and is shared with the team's group. She generates a "Last week" report with the sections Achievements and Risks and Blockers, length Concise [3]. She pastes the Loop component into her email. Now the task part is current without manual copying.
3. **Week 6: review.** She keeps both. The scheduled task covers emails and meetings; the Planner report covers tasks. She does not automate sending. The department head gets the report from a person who has read it.

**What she avoided:** building a custom agent for a job two built-in tools already do.

## Worked example 2: a Planner triage that grows step by step

**Situation (illustrative).** A project office with 12 plans loses track of overdue tasks.

1. **Week 1:** each project lead schedules a Monday task: "List overdue tasks in my plans with owner and days overdue" [1].
2. **Week 3:** the leads use the Planner Agent to update due dates and draft status reports for shared plans [2][3].
3. **Week 6:** the office builds a Copilot Studio agent with three Planner tools, hard-coded plan IDs and precise tool descriptions. Setting a task to "Urgent" runs through an agent flow with a manual approval stage by the office lead [4][5].
4. **Week 8:** the office checks credits per week for the agent flow and sets an owner for the agent and the flow.

**What would break it:** a premium plan where status reports are not supported [2], an agent that may choose any plan in the tenant, or flow runs that are blocked because the environment ran out of Copilot Credits [4].

## Common mistakes when automating reports with Copilot

| Mistake | Why it hurts | Better |
|---|---|---|
| Building a custom agent first | Weeks of work for a job a scheduled task does | Start with the lightest tool |
| Vague recurring prompts | Different format every week | Fixed time window, format and sources |
| Sending AI reports without review | Wrong facts spread under your name | Human review before sending |
| Letting the model choose plans and groups | Wrong plan, wrong task | Hard-code IDs |
| One-word tool descriptions | Agent picks the wrong action [8] | Describe purpose, inputs and when to use |
| No credit estimate for agent flows | Runs blocked when credits run out [4] | Estimate actions per day; enable pay-as-you-go |
| AI stages deciding sensitive approvals | Decisions without a responsible person [5] | Keep a human stage for money, legal and HR |
| No owner for flows and agents | Failures go unnoticed | Name an owner and a failure contact |

## Limits and licensing (as of December 2026)

- **Scheduled tasks:** Microsoft Copilot license; Copilot Chat on web and desktop only in the initial release; no maximum documented [1].
- **Planner Agent:** edits limited to six fields; status reports need a group-shared plan with 10 or more tasks; generating needs a Microsoft 365 Copilot license; still rolling out; premium plan support unclear [2][3].
- **Agent flows:** billed per action in Copilot Studio capacity; blocked without credits; conversion from cloud flows is one-way [4].
- **Multistage approvals:** preview, not for production use [5].
- **Cowork:** scheduled and event-driven tasks that ask before sensitive actions such as sending an email [6]. Cost and setup are in the unit 15 article.
- **Accuracy:** every automated report can contain errors that look plausible. The time you spend checking belongs in the time you save.

**Automation checklist**

- [ ] The process has a clear trigger and a clear end
- [ ] You picked the lightest tool that works
- [ ] You know the cost model: license, capacity or credits
- [ ] Actions that send, delete or pay have a human approval step
- [ ] Every scheduled task, flow and agent has a named owner
- [ ] A failure sends a message to a person, not to nobody
- [ ] You review the setup after four weeks: time saved, corrections, cost

## FAQ

### How do I automate a weekly report with Copilot?

Run the report prompt once in Copilot Chat, hover over it, select **Schedule this** and choose the day and time. The result appears in your Chats each week [1]. Review it before you send it.

### What happened to Copilot scheduled prompts?

They are now called Scheduled tasks and are managed in Task Hub, in the **Scheduled** tab. You can run, edit, pause or delete them [1].

### Can Copilot scheduled tasks run in Teams or Outlook?

Not in the initial release. As of December 2026, Microsoft says Teams, Outlook and mobile are not included; scheduled tasks run from Copilot Chat on web and desktop [1].

### How do I create a status report with the Planner Agent?

Open a plan shared with a Microsoft 365 Group that has at least 10 tasks, go to the **Reports** tab, select **Get Started**, pick a period and select **Generate report**. You need a Microsoft 365 Copilot license to generate it [3].

### What is the difference between an agent flow and a Copilot agent?

An agent flow follows a fixed path: "the same input always produces the same output" [4]. An agent interprets a request and chooses actions. You can combine them by adding a flow to an agent with the **When an agent calls the flow** trigger [4].

### Do agent flows cost extra?

Yes. Every action consumes Copilot Studio capacity, paid in Copilot Credits. When an environment has no credits, new runs are blocked [4].

### What are Copilot Actions?

"Copilot Actions" was the name Microsoft used at Ignite 2024 for recurring, fill-in-the-blank prompts. As of December 2026, the closest features are scheduled tasks and Cowork [1][6]. In agent building, "actions" are what let an agent change data in other systems [7].

## Conclusion and next steps

Automating reports with Copilot is mostly a choice of tool. A scheduled task covers recurring summaries you read yourself. The Planner Agent keeps tasks and status reports current. Agent flows handle fixed processes, billed per action. Custom agents with tools come last, with hard-coded IDs, precise tool descriptions and a human approval before anything that sends, deletes or pays.

**Your next steps**

- [ ] Schedule one recurring prompt from the templates above and review it for four weeks
- [ ] Generate one Planner status report for a shared plan with at least 10 tasks
- [ ] List your recurring jobs and mark each: read only, changes tasks, changes other systems
- [ ] If you build in Copilot Studio, write tool descriptions before instructions
- [ ] Continue with unit 15, [Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/), or go back to the [course overview](https://www.m365.fm/learn/course/copilot-productivity-professional/)

Related on m365.fm: [what a Copilot agent is](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/) (unit 11) · [Copilot prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/) (unit 3) · [controlling agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/) (unit 18) · Glossary: [agent flows](https://www.m365.fm/entity/agent-flows/), [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), [Microsoft Planner](https://www.m365.fm/entity/microsoft-planner/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Schedule your most used Copilot prompts (Scheduled tasks in Task Hub; page date November 4, 2026, updated November 18, 2026). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/schedule-your-most-used-copilot-prompts (S)
2. What can you do with Planner Agent in Copilot? Microsoft Support. https://support.microsoft.com/en-US/Planner/what-can-you-do-with-planner-agent-in-copilot (S)
3. Generate automatic status reports with Planner Agent. Microsoft Support. https://support.microsoft.com/en-us/Planner/copilot/generate-automatic-status-reports-with-planner-agent (S)
4. Agent flows overview (last updated November 4, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
5. Build advanced approvals in agent flows (multistage approvals, preview; last updated June 30, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals (S)
6. Use Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/use-cowork (S)
7. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
8. Extend your agent with Model Context Protocol (last updated November 20, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp (S)
9. Get started with Copilot in SharePoint (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
10. New name for Azure Active Directory (last updated May 7, 2025). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/new-name (S)
11. Create task priorities using Planner (updated November 19, 2026). Microsoft Support. https://support.microsoft.com/en-us/planner/create-task-priorities-using-planner (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 14 "Automate reports and tasks". Videos: K6TsHy0-6oo "Build a Copilot Plugin for Project Status Across Microsoft 365" ("plugin" and "Azure Active Directory" outdated, flagged), 13wP7hn5UOc "Automate Microsoft Planner with Copilot Studio Agent" (two lessons used, marked as course recommendations), rQWlfNUbmCs "Microsoft Copilot Actions: How They Actually Work (Ignite 2024)" (name outdated, answer vs action concept used).
- Boundary to unit 15: Cowork only in the decision table, limits list and FAQ; cost and goal writing are left to unit 15. Boundary to unit 13: SharePoint agents only linked. Boundary to unit 18: governance only linked.
- Contradiction between [2] (premium plans not supported for status reports) and [3] (basic and premium plans listed); stated in the article, recheck.
- "Azure AD is now Microsoft Entra ID" and Planner priority values (Urgent, Important, Medium, Low) now sourced [10][11] (Round A).
- Practical guidance without a source is our recommendation: risk table, prompt templates, tool description table, both worked examples (illustrative), the credit arithmetic (10 actions × 24 runs = 240).
- Volatile: scheduled task platforms [1], Planner Agent field limits and rollout [2][3], agent flow billing [4], multistage approval preview [5], Copilot in SharePoint billing split [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 14 section of `microsoft-365-copilot-agents.md`, the English video summaries of K6TsHy0-6oo and 13wP7hn5UOc and the German transcript of rQWlfNUbmCs.
- Re-verified online today: [1] rename, license, three creation paths, management actions, platform limits, results in Chats; [2] capabilities, six fields, Task catch-up, premium note; [4] deterministic quote, triggers, capacity, blocked runs, one-way conversion, Designer path; [5] AI stage, preview, sensitive approvals quote; [8] tool description quote. New sources: [3] status report steps and requirements, [6] Cowork approvals, [7] agents and actions definition, [9] Copilot in SharePoint automation billing.
- Internal links checked in repo data: course page (3x), units 3, 11, 13, 15, 18; blog posts copilot-prompts-for-planner-the-ultimate-guide-to-smarter-project-management, copilot-to-do-list-planner-and-to-do-for-project-managers, migrating-power-automate-cloud-flows-to-agent-flows, copilot-studio-agent-flows-vs-power-automate-cloud-flows (data/sidebar_related.json); entities agent-flows, copilot-studio, microsoft-planner, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,349.
- No exam codes, no em dashes, no YouTube links.
- Open: premium plan support for status reports; whether scheduled tasks reach Teams and Outlook after the initial release.

### Round A: fact check 2026-12-04

- Re-checked [1] (rename, license, web/desktop only, Teams/Outlook/mobile excluded in initial release), [2] (six fields, premium plans not supported, page updated December 1, 2026), [3] (shared basic and premium plans, 10 tasks, license, named orgs, rolling out, updated November 19, 2026), [4], [5] (still preview). Premium contradiction still present in Microsoft pages; article wording kept.
- Fixed: credits run-out wording (new runs blocked, running runs complete). Added sources [10] Entra ID rename and [11] Planner priority values.
- Word count (`wc -w`, H1 to end of conclusion): 4,354.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box ("unit 14 of 20"; prev/next links to units 13 and 15 checked).
- Overlap with unit 11: removed the repeated Microsoft agent definition from the opening section and linked unit 11 instead.
- Meta title 52, description 146 characters; FAQ 7 questions; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4,341.
