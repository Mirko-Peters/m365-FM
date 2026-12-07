---
title: "Planner Agent vs Copilot Studio Agent: Which to Use for Tasks"
summary: "Planner Agent vs Copilot Studio: use the built-in agent for licensed users' own tasks, build a Copilot Studio agent for fixed team rules or unlicensed users."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-planner, copilot-studio, generative-orchestration, copilot-credits, power-automate]
video: 13wP7hn5UOc
video_title: "Stop Dragging Tasks! Automate Microsoft Planner with Copilot Studio"
video_date: 2026-10-26
keypoints:
  - "Planner Agent is Microsoft's built-in agent in Copilot for work, on the web and in Teams, and requires an active Microsoft Copilot license."
  - "A Copilot Studio Planner agent uses Planner connector actions such as Create a task, List tasks and Update a task as tools."
  - "Neither option works with Planner premium plans: the Planner connector supports basic plans only, and Planner Agent doesn't support premium plans."
  - "Planner Agent shows AI-generated tasks in draft mode for review and can't delete tasks or undo changes."
  - "In Copilot Studio, each tool call is an agent action billed at 5 Copilot Credits, with no charge for Microsoft 365 Copilot licensed users acting under their own identity."
  - "Generative orchestration picks a tool by its name and description, so a vague tool description is a likely reason a custom agent calls the wrong action."
faq:
  - q: "Can Planner Agent and a Copilot Studio agent work on the same plan?"
    a: "Yes, as long as it is a basic plan. Both act with the signed-in user's permissions when the Copilot Studio tools use end-user credentials, so a task created by one shows up for the other. Agree on one owner for naming and bucket rules, or the two will drift apart."
  - q: "Can users without a Microsoft Copilot license use a Copilot Studio Planner agent?"
    a: "Yes, if you share the agent with them and your tenant has Copilot Credits. Their tool calls are billed as agent actions at 5 Copilot Credits each. Planner Agent itself is not available to them, because it requires an active Microsoft Copilot license."
  - q: "Does each user need their own Planner connection in a Copilot Studio agent?"
    a: "With end-user credentials, yes. Microsoft Learn lists the Planner connection as not shareable, so each user signs in with their own connection. That also keeps users limited to plans they can already open."
  - q: "Can an admin turn off Planner Agent?"
    a: "Yes. Microsoft Support says Planner Agent is available only in tenants whose IT admins have not disabled the agent in the Admin Center. A custom Copilot Studio agent is controlled separately through its own sharing and publishing settings."
---

Planner Agent vs Copilot Studio comes down to who uses it and how strict the rules must be. Use the built-in Planner Agent when people with a Microsoft Copilot license want help with their own tasks across plans. Build a Copilot Studio agent when a team plan needs fixed rules, a confirmation step or users without Copilot licenses.

Both turn a sentence such as "create three tasks for next week's sprint" into Planner tasks. They differ in licensing, control, cost and what they refuse to do.

## What is the difference between Planner Agent and a Copilot Studio agent?

Planner Agent is a ready-made agent from Microsoft. A Copilot Studio agent is one you build yourself, with the Planner connector as its tools.

According to Microsoft Support, Planner Agent "helps you ask questions about your work, create and update tasks and plans, and create status reports." You open it from Microsoft Copilot for work on the web or in Teams. It needs an active Microsoft Copilot license, and admins can disable it.

A Copilot Studio Planner agent is a custom agent with generative orchestration that uses Planner connector actions as tools. It does only what those tools allow.

| | Built-in Planner Agent | Copilot Studio Planner agent |
|---|---|---|
| Who can use it | Users with an active Microsoft Copilot license | Anyone you share it with |
| Plans | Private tasks, personal basic plans, recently opened meeting plans and shared basic plans | Basic plans through the Planner connector |
| Premium plans | Not supported | Not supported |
| Review before changes | AI-generated tasks appear in draft mode | Optional "Ask the end user before running" per tool |
| Delete tasks | Not supported | Possible with "Delete a task (Preview)" |
| Extras | Status reports, task catch-up, plans from Word, Excel or PowerPoint files | Any other tool you add, such as an agent flow |
| Rules | General purpose | Your instructions, fixed plan, fixed buckets |
| Effort | Add it and use it | Build, test, publish, maintain |

My rule of thumb: if the person asking is also the person who owns the work, start with Planner Agent. If the agent has to enforce a team's way of working, build it.

## What can the built-in Planner Agent do?

Planner Agent answers questions about your tasks, creates and edits tasks and plans, and writes status reports. It works with private tasks, personal basic plans and the meeting and shared basic plans you recently opened.

Its limits matter for a team decision:

- Premium plans "aren't currently supported."
- "Delete and undo actions aren't currently supported through Planner Agent."
- Checklists, attachments, labels and existing task notes can't be edited.
- The plan picker shows only your recently opened plans.

The draft mode is its best feature. Tasks and updates appear as cards that you approve or reject before anything changes in Planner.

## When should you build a Copilot Studio Planner agent instead?

Build your own when Planner Agent's general-purpose behavior doesn't fit how your team works. Three cases are typical.

1. **Fixed rules for one team plan.** You set the group ID and plan ID as **Custom value**, so the agent never asks for them and never writes to the wrong plan. Instructions add your bucket and naming rules.
2. **Users without Copilot licenses.** Planner Agent requires a license. A custom agent can be shared with anyone, and their usage is billed in Copilot Credits.
3. **More than Planner.** A custom agent can combine Planner tools with other connectors or an agent flow, for example to create one task per meeting attendee.

The video builds such an agent with three tools: Create a task, List tasks and Update a task. On the Planner connector, Create a task needs a group ID, plan ID and title; Update a task needs only the task ID. The agent finds that ID through an earlier List tasks call.

## How does a Copilot Studio agent choose the right Planner action?

Generative orchestration reads each tool's name and description. Microsoft Learn says: "Generative orchestration uses the description to decide when to use the tool. Say what the tool does and when to use it."

This is where many custom agents go wrong. "Create a new task in Planner" is correct but thin. A description such as "Creates one task per item the user names. Summarize long titles; don't ask for a title" lets the agent split one request into several calls. If your agent keeps picking the wrong action, the article on [debugging generative orchestration](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-generative-orchestration-wrong-topic-trigger-debugging/) walks through the checks.

Keep the toolset small. An agent can have up to 128 tools, but Microsoft recommends 25 to 30 for the best results. A Planner agent needs three to five.

## What does each option cost?

Microsoft Support ties Planner Agent to an active Microsoft Copilot license and describes no separate usage charge. A Copilot Studio agent consumes [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

| Copilot Studio feature | Copilot Credits | Microsoft 365 Copilot licensed user |
|---|---|---|
| Agent action (each tool call) | 5 | No charge |
| Generative answer | 2 | No charge, with exceptions |
| Agent flow actions, per 100 | 13 | No charge when started from the agent by a licensed user |

The no-charge rule applies when the agent runs under the licensed user's authenticated identity. It doesn't apply to agents on the Microsoft Copilot harness, and autonomous runs started by a trigger or flow are billed at the standard rate.

Before you build for unlicensed users, estimate the cost: requests per day × tool calls per request × 5 credits. A "list, then update" request is two tool calls.

## Which limits apply to both options?

Both depend on Planner's basic plans. Microsoft Learn states: "The Planner connector currently supports basic plans only." If your team runs [Planner premium plans](https://www.m365.fm/community/u/mirko-p/blog/planner-premium-plans-dependencies-resources-limits/), neither agent can reach them today.

For the custom agent, three more points:

- **Throttling:** 100 API calls per connection per 60 seconds.
- **Connections:** the Planner connection is not shareable. With end-user credentials, each user signs in once, and "users only get data they're allowed to see."
- **Publishing:** you must publish at least once, then add the **Microsoft 365 and Microsoft Teams** channel. Showing the agent to everyone in the org needs admin approval.

For deterministic jobs such as "whenever a form response arrives, create a task," neither agent is the right tool. That is a Power Automate flow, as described in [automating project management tasks in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/automate-project-management-tasks-in-microsoft-365/).

## How do you decide in practice?

Ask three questions in order. Does every user have a Microsoft Copilot license? Is the work spread across many basic plans the users already open? Is a draft review enough as a safety step? If all three answers are yes, use Planner Agent.

If any answer is no, build a Copilot Studio agent, fix its plan, turn on confirmation for updates, and leave the delete action out. Either way, pilot Planner Agent with licensed users for two weeks first. The requests it can't handle become the specification for your custom agent.

## Sources

- https://support.microsoft.com/en-us/planner/what-can-you-do-with-planner-agent-in-copilot
- https://support.microsoft.com/planner/planner-agent-limitation
- https://support.microsoft.com/en-us/Planner/how-to-access-planner-agent-in-copilot
- https://learn.microsoft.com/en-us/connectors/planner/
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams
