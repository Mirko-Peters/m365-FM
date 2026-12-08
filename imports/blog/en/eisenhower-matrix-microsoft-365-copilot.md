---
title: "Eisenhower Matrix in Microsoft 365: Planner, To Do and Copilot"
summary: "Eisenhower matrix in Microsoft 365: map the four quadrants to Planner, To Do and Outlook, sort tasks with a Copilot prompt and keep the grid current."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [microsoft-planner, microsoft-to-do, outlook, copilot-chat, workflows-agent]
video: VxU7QHltv_Y
video_title: "Why Task Lists Are Failing You   How Eisenhower, Microsoft 365 and Copilot Turn Busywork into Real P"
video_date: 2026-10-30
keypoints:
  - "The Eisenhower matrix sorts tasks on two questions, urgent and important, into four quadrants: do, schedule, delegate and drop."
  - "In Microsoft 365, do-now tasks fit To Do or My Day, scheduled work fits an Outlook calendar block, and delegated work fits a shared Planner plan."
  - "Copilot only sorts by urgency and importance if the prompt names both criteria and asks for four groups."
  - "Planner capabilities in Copilot chat can edit a task's priority, but task editing covers only name, progress, dates, priority and plan name."
  - "Office 365 for IT Pros reports that Microsoft is withdrawing Prioritize my inbox in Outlook, so don't build a quadrant routine on it."
  - "My rule of thumb: let Copilot propose the quadrant and keep the final decision on anything you delegate or drop."
faq:
  - q: "Is there a built-in Eisenhower matrix template in Microsoft Planner?"
    a: "The Microsoft pages I used don't describe one. You can build it yourself with a personal plan and four buckets named Do, Schedule, Delegate and Drop. Keep shared work in the team's plan and only your personal triage in the personal one."
  - q: "Can Copilot sort my Outlook flagged emails into quadrants?"
    a: "Microsoft Support says Planner capabilities in Copilot chat can answer questions about flagged emails and your tasks. Ask it to group them by urgency and importance and it returns a proposal. Treat that list as a draft and move the items yourself, because Copilot does not keep the grid for you."
  - q: "Does the Eisenhower prompt work in Teams meetings?"
    a: "Yes, if the meeting was transcribed. Microsoft Support says live transcription must be on during the meeting to prompt Copilot about it afterwards. Without a transcript, post-meeting Copilot in the meeting chat uses only chat content, so action items spoken aloud are missed."
  - q: "Do I need a Copilot license for this setup?"
    a: "The manual quadrant setup with To Do, Planner and Outlook needs no Copilot license. According to Microsoft Support, the Planner Agent requires a Microsoft Copilot license, and the Workflows agent requires membership in the Frontier program. Check which Copilot features your own license includes before you plan an automated version."
---

The Eisenhower matrix in Microsoft 365 works best when each quadrant has a fixed home: urgent and important tasks in To Do, important but not urgent work as Outlook calendar blocks, urgent but unimportant tasks assigned in a shared Planner plan, and everything else dropped. Copilot can propose which quadrant a new task belongs to, but only when your prompt names both criteria, and you make the final call.

The matrix itself is simple. The hard part is keeping it up to date during a busy week. This guide shows where each quadrant should live in Microsoft 365, which prompt makes Copilot sort by urgency and importance, and where automation helps or hurts.

## What is the Eisenhower matrix?

The Eisenhower matrix is a prioritization grid with two axes, urgency and importance, that produces four quadrants. Each quadrant has one action: do it, schedule it, delegate it or drop it.

Urgent means time pressure: a deadline today, a customer waiting, a meeting in an hour. Important means the task moves a goal you are measured on. The matrix exists because the two get mixed up. An all-caps meeting invite feels urgent but may not matter to your role. A strategy draft due in three months is important, yet nobody chases you about it today, so it slips.

A plain task list fails here because it gives every item the same weight. A two-minute admin task sits next to a proposal that affects the next quarter, and the easy item usually wins.

## Where does each quadrant live in Microsoft 365?

Give every quadrant one tool and one action, so you never decide twice. The table below is my mapping. It uses features Microsoft documents for To Do, Planner and Outlook.

| Quadrant | Action | Home in Microsoft 365 | Why it fits |
|---|---|---|---|
| Urgent and important | Do today | To Do (My Day) or a private Planner task with a due date | Personal, visible every morning, flagged emails land in the Flagged email list |
| Important, not urgent | Schedule | Outlook calendar block (focus time) | Time on the calendar is protected in a way a list entry is not |
| Urgent, not important | Delegate | Task in a shared basic Planner plan, assigned to a colleague | Assigned tasks show up for that person under Assigned to me |
| Neither | Drop | Archive the email, delete or close the task | Keeps the active lists short |

A few documented details make this work. Microsoft Support says flagged emails from a primary, Microsoft-hosted mailbox appear in To Do under **Flagged email**, which you can turn on or off under **Settings > Flagged email**. The Planner app in Teams shows **Private tasks**, **Assigned to me**, **Flagged emails** and **All** in one place. For the background on how these lists connect, see [how Microsoft To Do connects with Teams, Outlook and Planner](https://www.m365.fm/community/u/mirko-p/blog/integrate-microsoft-to-do-with-teams-outlook-and-planner/).

## How do you build an Eisenhower matrix in Planner?

The Microsoft pages I checked don't describe a ready-made Eisenhower template for Planner, so you build the grid yourself. My setup:

1. Create one personal plan in [Microsoft Planner](https://www.m365.fm/entity/microsoft-planner/) for your own triage.
2. Add four custom buckets named **Do**, **Schedule**, **Delegate** and **Drop**. Each bucket is one quadrant.
3. Keep team work in the team's shared plan. Your personal plan only holds your own sorting, so colleagues never see half-decided items.
4. Open **My Tasks** in the Planner app in Teams to see **Private tasks**, **Assigned to me** and **Flagged emails**, and move new items into the right bucket during your daily review.

## How do you make Copilot sort tasks into the Eisenhower matrix?

Name both criteria and ask for four groups. A prompt like "summarize my tasks" returns another flat list. Copilot sorts by quadrant only when the prompt defines the categories.

Microsoft Support describes four parts of a good prompt: goal, context, source and expectations. Applied to the matrix, that looks like this (my wording, built on Microsoft's structure):

> List every action item from this meeting. Group them in four sections: urgent and important, important but not urgent, urgent but not important, neither. Urgent means due within two working days. Important means it affects the product launch. Add the owner and due date for each item.

Defining "urgent" and "important" in the prompt matters. Without a definition, Copilot guesses, and its guess may not match how your manager measures you.

Where to run it:

- **Teams meetings:** after the meeting, open Copilot in the meeting chat or the **Recap** tab. Live transcription must have been on during the meeting, otherwise Copilot only sees chat content.
- **Copilot chat with Planner:** Microsoft lists the example prompt "Show my tasks and help me prioritize what needs attention", and Copilot can draft private tasks from emails and change a task's priority. You can also edit tasks through interactive task cards.
- **Outlook:** the Copilot in Outlook FAQ says **Schedule with Copilot** can add events such as focus time, which is a direct way to book a quadrant-two block.

More ready-made wording is in [Copilot prompts for Outlook and Teams meetings](https://www.m365.fm/community/u/mirko-p/blog/copilot-prompts-for-outlook-and-teams-meetings/).

## Can you automate the routing of each quadrant?

Partly. Copilot can classify, and an automation can move the result, but the documented tools have limits you should know first.

The **Workflows agent** builds automations from a plain-language description and offers recurrence, Prompt Copilot, Outlook steps such as create event, and a Planner step that lists your tasks. It is a Frontier feature, available only in English, and workflows can't be shared. Microsoft's Workflows article lists no Planner action for creating tasks, so a weekday morning workflow can ask Copilot to group your tasks and book a focus block in Outlook, but moving tasks into Planner still needs Power Automate or a manual step.

**Power Automate** with the Planner connector is the general-purpose route. Microsoft Learn lists it as a standard connector with three triggers: a task is created, a task is assigned to me and a task is completed.

My rule of thumb: automate the move into **Do** and **Schedule**, because a wrong placement there costs only a few minutes. Keep **Delegate** and **Drop** as manual decisions. A colleague who receives a task by mistake, or an email silently archived, costs far more than the sorting time you saved.

## What are the limits of a Copilot-based Eisenhower setup?

Copilot proposes a quadrant; it doesn't know your priorities unless you tell it. Four limits matter in practice:

1. **Prioritize my inbox may not stay.** Office 365 for IT Pros reports that Microsoft is withdrawing Outlook's Prioritize my inbox. I couldn't confirm the timeline on a Microsoft page, so check your tenant's message center, and don't build your quadrant routine on it.
2. **Planner editing is narrow.** Copilot chat can edit only a task's name, progress, due date, start date, priority and plan name.
3. **Transcription is a prerequisite.** No transcript means no reliable action items from a spoken meeting.
4. **Mailbox scope.** Copilot in Outlook doesn't work on encrypted or IRM-protected emails and doesn't work on group mailboxes.

The upkeep problem doesn't disappear either. Copilot takes over the first sort, but you still need a short daily review: move what changed, delete what no longer matters and check that quadrant two still has time on next week's calendar. That review is ten minutes of judgment, not an hour of shuffling lists.

Start small: one prompt after your most important recurring meeting, one personal triage plan, one focus block per week. Add automation only once the manual routine has held for a few weeks. For the wider task setup around Planner and Copilot, see [the Copilot to-do list guide for project managers](https://www.m365.fm/community/u/mirko-p/blog/copilot-to-do-list-planner-and-to-do-for-project-managers/).

## Sources

- [Microsoft Support: Get started writing prompts in Microsoft Copilot](https://support.microsoft.com/topic/f6c3b467-f07c-4db1-ae54-ffac96184dd5)
- [Microsoft Support: Planner capabilities in Microsoft 365 Copilot](https://support.microsoft.com/planner/what-are-planner-capabilities-incopilot-newchat)
- [Microsoft Support: Access Planner Agent](https://support.microsoft.com/planner/copilot/access-planner-agent)
- [Microsoft Support: Using Microsoft To Do with flagged email from Outlook](https://support.microsoft.com/en-us/todo/using-microsoft-to-do-with-flagged-email-from-outlook)
- [Microsoft Support: To Do vs. Planner](https://support.microsoft.com/ToDo/to-do-vs-planner)
- [Microsoft Support: Use the Planner app in Teams](https://support.microsoft.com/en-us/office/use-the-tasks-app-in-teams-e32639f3-2e07-4b62-9a8c-fd706c12c070)
- [Microsoft Support: Frequently asked questions about Copilot in Outlook](https://support.microsoft.com/outlook/frequently-asked-questions-about-copilot-in-outlook)
- [Microsoft Support: Catch up on meetings with Microsoft 365 Copilot in Teams](https://support.microsoft.com/en-US/teams/copilot/catch-up-on-meetings-with-microsoft-365-copilot-in-teams)
- [Microsoft Support: Get started with Workflows in Microsoft 365 Copilot](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-workflows-in-microsoft-365-copilot)
- [Microsoft Learn: Planner connector](https://learn.microsoft.com/en-us/connectors/planner/)
- [Office 365 for IT Pros (third-party report): Prioritize My Inbox retirement](https://office365itpros.com/2026/11/04/prioritize-my-inbox-retirement/)
