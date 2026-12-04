---
title: "Automate Tasks With Copilot Agents: Pick the Right Option"
summary: "Automate tasks with Copilot agents: scheduled tasks for recurring prompts, the Workflows agent for Microsoft 365 steps, Copilot Studio for event triggers."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [copilot-chat, workflows-agent, copilot-agent-builder, copilot-studio, autonomous-agent, copilot-credits]
video: Sdpqv569A18
video_title: "Microsoft Copilot Agents: How to Automate Your Daily Tasks"
video_date: 2026-11-25
keypoints:
  - "Scheduled tasks (formerly scheduled prompts) rerun a saved Copilot prompt at a set time and need a Microsoft Copilot license."
  - "The Workflows agent builds automations from a plain-language description, with recurrence, Outlook, Teams, SharePoint, Planner and Approvals steps."
  - "Agent Builder agents answer from your knowledge but can't run actions, connectors or workflows. For actions, copy the agent to Copilot Studio."
  - "Copilot Studio event triggers start an agent without anyone typing, but only with generative orchestration and only with the maker's credentials."
  - "Autonomous runs bill Copilot Credits even for Microsoft 365 Copilot licensed users, so a short recurrence interval gets expensive fast."
  - "Rule of thumb: start with the smallest option that does the job and keep a human approval on anything that sends or changes data."
faq:
  - q: "Can a scheduled Copilot task send its result to me by email or Teams?"
    a: "The current Support article doesn't describe that. Results of a scheduled task appear in the Chats section of the Copilot window. If you need the result delivered to Teams or Outlook, build it with the Workflows agent, which can post a Teams message or send an email."
  - q: "Do I need a Power Automate license to use the Workflows agent?"
    a: "Microsoft's Support article asks for a Microsoft Copilot license, Frontier access and a data policy that allows the SharePoint, Approvals, Teams, Planner, M365Copilot, Outlook and AI actions connectors. It does not name a separate Power Automate license. Workflows are stored in a dedicated Copilot workflows environment in your tenant's region."
  - q: "Can I share an automation I built with the Workflows agent with my team?"
    a: "No. Microsoft lists sharing as a current limitation of Workflows. If several people should rely on the same automation, build it as a Power Automate flow or a Copilot Studio agent that you publish to them."
  - q: "Why did my autonomous Copilot Studio agent stop running?"
    a: "Check credits first. If a tenant passes 125% of its prepaid Copilot Credits capacity without pay-as-you-go overage, agents in that environment are blocked. Also check whether an action waits for user sign-in, which stalls autonomous runs, and look at the Activity page for failed triggers."
---

To automate tasks with Copilot agents, match the job to the right tool. Use a scheduled task when you want the same prompt answered every day or week. Use the Workflows agent when a task moves data between Outlook, Teams, SharePoint or Planner. Use a Copilot Studio agent with an event trigger when work must start on its own.

Most people start with the wrong tool. They build a custom agent for something a scheduled prompt could do, or they expect an Agent Builder agent to send emails. This guide maps daily tasks to the option Microsoft documents for them, with the limits and costs that decide the choice.

## Which daily tasks can you automate with Copilot agents?

Repetitive tasks with a clear trigger and a clear result fit best: recurring summaries, inbox triage, status posts, approvals and reactions to new files or list items.

| Daily task | Best fit | Starts by | Can act (send, update)? |
|---|---|---|---|
| Monday summary of last week's emails and meetings | Scheduled task in Copilot Chat | Schedule | No, result lands in Copilot chats |
| Weekday inbox digest posted to you in Teams | Workflows agent | Recurrence | Yes, Microsoft 365 steps only |
| Approval for new SharePoint list items | Workflows agent (scheduled check) or Power Automate (event) | Schedule or event | Yes |
| Answering team questions from a policy library | Agent Builder agent | User prompt | No actions |
| Checking each new Dataverse row or OneDrive file and creating follow-up tasks | Copilot Studio agent with event trigger | Event | Yes, via actions and connectors |

My rule of thumb: if the task is "tell me something on a schedule", stay in Copilot Chat. If it is "do something in Microsoft 365", try Workflows. If it must run for other people or reach other systems, go to Copilot Studio.

## How do you schedule a recurring Copilot prompt?

In Copilot Chat, hover over a prompt you already ran, select **Schedule this**, pick when and how often it runs, and select **Save**. Microsoft has renamed scheduled prompts to **Scheduled tasks** and manages them in Task Hub.

After a run, the answer appears in the Chats section on the left of the Copilot window, bolded with a task icon. Under the Task icon and the **Scheduled** tab you can run a task now, edit its schedule, pause it or delete it.

Limits worth knowing: a Microsoft Copilot license is required, and the initial release doesn't support Teams, Outlook or mobile. It works in Copilot Chat, Microsoft Copilot on the web and the desktop app. Microsoft notes the new Home experience is still rolling out, so menus may look different.

Good candidates: a Friday recap of decisions from your meetings, a morning list of emails that still need a reply, or a weekly check of a project folder for new documents.

## How do you automate a task with the Workflows agent?

Open **Workflows Agent (Frontier)** from your agents, describe the task in plain language, and name the services involved. The agent builds the workflow, you save it, test it and watch runs on the **Activity** page. Microsoft's own example reviews unread emails every weekday morning and sends a grouped summary to you in Teams.

The building blocks are limited to Microsoft 365:

- **Triggers and built-ins:** recurrence, AI actions, Prompt Copilot
- **Outlook:** get emails or events, send email, save a draft, reply, create event, find a meeting time
- **Teams:** post a message or adaptive card, create a chat
- **SharePoint, Planner, Approvals:** add or list items, list my tasks, create an approval and wait for the response

Workflows is a Frontier (early access) feature, available only in English, workflows can't be shared, and non-Microsoft or custom connectors aren't supported. Similar site or channel names can lead it to pick the wrong one, so check every target in the designer. For a deeper walkthrough, see [Microsoft Workflows in Teams and Copilot](https://www.m365.fm/community/u/mirko-p/blog/microsoft-workflows-in-teams-and-copilot-how-to-automate/).

## Can an Agent Builder agent automate tasks?

Only the answering part. Agent Builder creates declarative agents that use instructions, knowledge such as SharePoint content and Copilot connectors, and skills. Microsoft states it doesn't support actions, connectors or workflows, and the agents don't work in Teams group or one-on-one chats.

An onboarding or HR agent that answers the same ten questions from the official documents removes a lot of repetitive work. When you need it to act, Microsoft's documented path is to copy the agent to Copilot Studio. If you're unsure which ready-made agents already cover a task, check [Microsoft 365 Copilot agents worth using at work](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-agents-worth-using-at-work/) before you build anything.

## When do you need a Copilot Studio agent with event triggers?

When the work must start without a person typing, for example when a file is created in OneDrive, a Planner task is completed, a Dataverse row changes or a recurrence fires. The trigger sends a payload to the agent, and the agent decides which actions or topics to run.

Three requirements trip people up:

1. Event triggers only work with **generative orchestration** turned on.
2. They run with the **maker's credentials**, so users can reach data through the agent that they couldn't reach themselves. Grant only the access the job needs.
3. Actions that wait for a user to sign in stall autonomous runs. Use maker authentication for those actions.

Microsoft also advises against chains of more than about 15 actions or topics in one sequence and warns that short recurrence intervals can hit service quotas. The step-by-step setup is in [Copilot Studio autonomous agents with event triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/).

## How much does it cost to automate tasks with Copilot agents?

Microsoft's Support articles for scheduled tasks and Workflows require a Microsoft Copilot license and don't list separate per-run charges. Copilot Studio agents consume [Copilot Credits](https://www.m365.fm/entity/copilot-credits/). Microsoft 365 Copilot licensed users get the features below at no charge when they chat with an agent, but agent flows started by autonomous runs are billed at the standard rate even for them.

| Agent feature | Copilot Credits |
|---|---|
| Classic answer | 1 |
| Generative answer | 2 |
| Agent action | 5 |
| Tenant graph grounding per message | 10 |
| Agent flow actions, per 100 | 13 |

Each trigger payload is processed like a user message. A recurrence every 10 minutes means a billed message every 10 minutes, plus whatever actions follow. If a tenant reaches 125% of its prepaid capacity and has no pay-as-you-go overage, agents in that environment stop responding.

My recommendation: set the longest recurrence interval the task tolerates and estimate credits per run before you publish.

## Which tasks should you keep for yourself?

Keep anything where a confident wrong answer causes real damage: sending external emails, changing records, approving money. Let the agent prepare and a person decide. Workflows has an Approvals step for exactly this. Start with one narrow, boring task, test it with real phrasings, and widen the scope only once it has run cleanly for a few weeks.

## Sources

- https://support.microsoft.com/en-us/topic/schedule-your-most-used-copilot-prompts-29dfd5fb-211a-4515-88a6-730b8074e489
- https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-workflows-in-microsoft-365-copilot
- https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-agents-in-the-microsoft-365-copilot-app
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/copilot-studio-agent-builder
- https://learn.microsoft.com/microsoft-copilot-studio/authoring-triggers-about
- https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
