---
title: "Copilot Scheduled Tasks: What Replaced Copilot Actions"
summary: "Copilot scheduled tasks rerun a saved prompt on a schedule. How to set them up, what they need, what they can't do, and how they relate to Copilot Actions."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-chat, copilot-cowork, workflows-agent, api-plugins, declarative-agent]
video: rQWlfNUbmCs
video_title: "Microsoft Copilot Actions: How They Actually Work (Ignite 2024)"
video_date: 2026-11-27
keypoints:
  - "Microsoft Support says scheduled prompts are now called Scheduled tasks and are managed in Task Hub."
  - "A scheduled task reruns a saved Copilot prompt at a set time and frequency. The answer appears in the Chats section of the Copilot window."
  - "Scheduled tasks need a Microsoft Copilot license and, in the initial release, don't run in Teams, Outlook or mobile."
  - "In Copilot extensibility, actions are API and MCP plugins inside declarative agents. Tools that modify data ask the user for confirmation."
  - "Copilot actions is also a category in the Microsoft 365 admin center with image generation, screen sharing, Teams meetings and package uploads."
  - "Copilot Cowork can run prompts on a schedule and asks for approval before important actions such as sending an email."
faq:
  - q: "Is there still a feature called Copilot Actions in Microsoft 365?"
    a: "Microsoft Support doesn't document a user feature with that name today. The closest documented feature for recurring prompts is scheduled prompts, now renamed Scheduled tasks; the link to the Ignite 2024 Copilot Actions demo comes from the video, not from Microsoft's documentation. The name Copilot actions survives as a settings category in the Microsoft 365 admin center, and developers still build actions as API and MCP plugins for declarative agents."
  - q: "Can a scheduled task send an email or change my calendar?"
    a: "The Support article describes scheduled tasks as prompts that Copilot runs on a schedule, with the response delivered to your Copilot chats. Microsoft's own examples keep drafts waiting for your approval and propose calendar fixes without changing the calendar. If the job must send or post something, use Cowork, which asks for approval before important actions, or the Workflows agent, where you can add an Approvals step and should test the workflow before relying on it."
  - q: "Why don't I see Schedule this in Copilot?"
    a: "Check three things. You need a Microsoft Copilot license, you must be in Copilot Chat or Microsoft Copilot on the web or desktop rather than Teams, Outlook or mobile, and the new Home experience is still rolling out, so the menu may sit in a different place."
  - q: "How do I stop a scheduled task?"
    a: "Select the Task icon in the left sidebar header and open the Scheduled tab. Pause moves an active task to the Inactive section, and Delete removes it completely. Deleted tasks don't show up under Inactive."
---

Copilot scheduled tasks are what Microsoft now calls recurring Copilot prompts: you save a prompt, pick a time and frequency, and Copilot runs it for you. Microsoft Support says scheduled prompts are now named Scheduled tasks and are managed in Task Hub. If you are looking for the "Copilot Actions" shown at Ignite 2024, scheduled tasks are the closest documented feature for recurring prompts today. Microsoft's Support article doesn't mention the old name, so treat that link as my reading of the demo, not an official statement.

The confusion is understandable. The word "actions" now shows up in at least four places in Microsoft's Copilot products, and each means something different. This guide sorts them out and shows how to use scheduled tasks safely.

## What happened to Copilot Actions?

The Ignite 2024 demo showed recurring "set it once, get an answer every week" prompts under the name Copilot Actions. Microsoft's current documentation describes that kind of feature as scheduled prompts, renamed Scheduled tasks, and doesn't refer to Copilot Actions at all. The word "actions" is now used for other things.

The Support article for this feature still carries the old title, "Schedule your most-used Copilot prompts", but states the new name and points to Task Hub as the place where you manage all tasks and schedules. If an older blog post or video tells you to look for Copilot Actions in the menu, look for **Schedule this** and the Task icon instead.

| Where you see "actions" | What it means today | Who uses it |
|---|---|---|
| Scheduled tasks (formerly scheduled prompts) | A saved Copilot prompt that runs on a schedule | Users with a Microsoft Copilot license |
| API and MCP plugins | Custom actions inside a declarative agent that call a REST API or MCP server | Developers and makers |
| Copilot actions in the admin center | A settings category: image generation, screen and camera sharing, Teams meetings, advanced package uploads | Microsoft 365 admins |
| Cowork approvals | Steps such as sending email or scheduling meetings that Cowork pauses on for your go-ahead | Users of Copilot Cowork |

My rule of thumb: when someone says "Copilot actions", ask whether they mean a schedule, a plugin or an admin setting. The answer decides who in your organization owns the problem.

## How do you create and manage Copilot scheduled tasks?

A scheduled task is a prompt with a timer. Copilot runs it at the time and frequency you choose and saves the answer as a chat.

You can create one in three ways, according to Microsoft Support:

1. Hover over a prompt you already ran in Copilot Chat, select **Schedule this**, choose when and how often it runs, and select **Save**.
2. Create a scheduled task directly in Copilot Chat.
3. Create a scheduled task from Task Hub.

After each run, the response appears in the **Chats** section on the left side of the Copilot window. Scheduled tasks are shown in bold with an icon. To manage them, select the Task icon in the left sidebar header and open the **Scheduled** tab. There you can **Run now**, **Edit Schedule**, **Pause** or **Delete** a task. Paused tasks move to the **Inactive** section, and deleted tasks disappear completely.

## What do you need to use Copilot scheduled tasks?

Scheduled tasks require a Microsoft Copilot license and run in Copilot Chat or Microsoft Copilot on the web and desktop.

The initial release doesn't include Microsoft Teams, Microsoft Outlook or mobile. Microsoft also notes that the new Copilot starting point, Home, where Chat and Cowork come together, is still rolling out, so the buttons may sit in a different place than in screenshots you find online. The Support article doesn't list a maximum number of tasks, a minimum interval or an expiry date, so I won't quote one.

## Can Copilot scheduled tasks send email or change things?

Treat a scheduled task as a reader, not a doer. It runs a prompt and puts the answer in your chats. That limit makes it a safe place to start.

Microsoft's own examples show this. The daily brief creates drafts that wait for your approval before sending. The calendar review proposes conflict fixes without changing the calendar. Both keep a person between Copilot and the change.

When you need Copilot to actually do something, two documented options take over:

- **Workflows agent.** The [Workflows agent](https://www.m365.fm/entity/workflows-agent/) builds automations from a plain-language description and can trigger on a schedule or on events. Supported steps include sending Outlook mail, posting to Teams, adding SharePoint list items and creating Approvals. Microsoft advises you to review and test AI-generated workflows before using them in production. It requires the Frontier program, works only in English, can't share workflows and doesn't support non-Microsoft or custom connectors.
- **Copilot Cowork.** Cowork can run prompts on a schedule, set up event-driven tasks and manage them in its **Automations** tab. Before an important action such as sending an email or scheduling a meeting, it pauses and asks for your go-ahead, and its approval prompts show a risk level for medium and high risk actions. More background is in [What is Microsoft Copilot Cowork](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/).

Scheduled tasks also appear alongside Notebooks, Pages and memory in [Hidden Microsoft 365 Copilot features most users miss](https://www.m365.fm/community/u/mirko-p/blog/hidden-microsoft-365-copilot-features-most-users-miss/).

## How do actions work in Copilot agents?

In developer terms, an action is an API or MCP plugin inside a [declarative agent](https://www.m365.fm/entity/declarative-agent/). Microsoft Learn defines these plugins as custom actions that let a declarative agent query a REST API or MCP server and, when supported, create, update and delete data.

They are not standalone plugins. Only the agent that contains them can use their functions. Copilot asks the user before sending data to a plugin for the first time. After that, tools that only retrieve data don't need confirmation, while tools that modify data do, unless the developer overrides the default.

That last clause matters. A confirmation button proves that a person agreed. It doesn't prove Copilot picked the right record. My recommendation: for any action that writes or deletes, read the details in the confirmation before you accept, and ask your developers not to switch confirmation off for write operations. The difference between plugins, connectors and grounding is explained in [Copilot plugins, Graph grounding and connectors](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/).

## Which scheduled tasks should you set up first?

Start with tasks where a wrong answer costs you nothing but a minute of reading.

Microsoft's examples make good starters: a workday brief at 8:00 a.m. with deadlines and pending actions, a Friday 4:00 p.m. review of meetings, email and Teams that separates what you owe from what others owe you, and a biweekly look at the next ten business days of your calendar.

When you write them:

- Ask for a list or a summary, not a change.
- Name the sources you care about, for example meetings, email and Teams.
- Ask Copilot to flag uncertainty rather than guess.
- Review the first three runs before you trust the task.

Once a summary keeps producing the same follow-up step, that step is your candidate for the Workflows agent or Cowork, with an approval in front of it.

## Sources

- [Microsoft Support: Schedule your most-used Copilot prompts](https://support.microsoft.com/en-us/topic/schedule-your-most-used-copilot-prompts-29dfd5fb-211a-4515-88a6-730b8074e489)
- [Microsoft Support: Get started with Workflows in Microsoft 365 Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-workflows-in-microsoft-365-copilot)
- [Microsoft Learn: Microsoft Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/)
- [Microsoft Learn: API and MCP plugins for declarative agents](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins)
- [Microsoft Learn: Configure Copilot settings in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/configure-copilot-admin-center)
