---
title: "Copilot vs Cowork vs Scout: Which Microsoft AI Layer to Use"
summary: "Copilot vs Cowork vs Scout: Chat answers when you ask, Cowork finishes delegated multistep tasks, Scout (now Autopilot) works on its own in the background."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-chat, copilot-cowork, autonomous-agent, frontier-program, github-copilot, work-iq]
video: MqoGC0bgbr8
video_title: "Copilot vs Cowork vs Scout: Microsoft's AI Layers Explained"
video_date: 2026-11-01
keypoints:
  - "Copilot Chat answers and drafts within one conversation. Cowork completes multistep work across Microsoft 365 and needs your approval before sensitive actions."
  - "Scout is a Frontier desktop app for Windows 11 and macOS 12 or later that works with files, shell, browser and Microsoft 365 data, also on schedules."
  - "Microsoft announced in September 2026 that Scout is now called Autopilot, a cloud-hosted agent with its own identity, memory and workspace."
  - "Cowork has been generally available since 16 June 2026, requires the Microsoft 365 Copilot license and is billed on usage in Copilot Credits."
  - "The Scout desktop preview needs Frontier enrollment, a Microsoft 365 Copilot license, a GitHub Copilot Business or Enterprise license and admin setup."
  - "Cowork can already run scheduled and event-driven tasks, so the line between delegated and proactive work is thinner than the marketing suggests."
faq:
  - q: "Is Scout the same as Windows Autopilot?"
    a: "No. Windows Autopilot is the Intune-based service for deploying and provisioning Windows devices. Autopilot in Microsoft Copilot is the new name for the Scout agent category. The names collide, so say Copilot Autopilot or Scout when you talk to your IT team."
  - q: "Can I use Scout without a GitHub Copilot license?"
    a: "Not in the current desktop preview. Microsoft Learn lists a GitHub Copilot Business or Enterprise license as a prerequisite, and Scout processes prompts through GitHub Copilot. The organization's GitHub policy must also allow the GitHub Copilot app for that user, because an assigned seat alone isn't enough."
  - q: "Do skills I build in Cowork work in Scout?"
    a: "Both products read skills from SKILL.md files. Cowork loads up to 50 custom skills from your OneDrive /Documents/Cowork/skills/ folder, Scout from local directories such as ~/.copilot/skills/. Microsoft doesn't document a shared skill library between the two, so plan to copy and test skills rather than expecting them to carry over."
  - q: "Is Scout available in GCC or sovereign clouds?"
    a: "No. Microsoft's Scout FAQ states that Scout isn't available in US Government cloud environments, including GCC, GCC High and DoD, or in sovereign and national clouds. Cowork, by contrast, is available in GCC through the Microsoft Copilot web app with reduced trigger options."
  - q: "Who controls whether employees can install Scout?"
    a: "IT does. Administrators manage Scout through Group Policy and Microsoft Intune administrative templates, which control who can use it and can turn off capabilities such as automations. Users also need local administrator permissions to install apps, and the admin must finish the Scout access setup before anyone can sign in."
---

Copilot vs Cowork vs Scout comes down to who starts the work. Copilot Chat helps inside one conversation when you ask. Cowork takes a delegated multistep task and finishes it across Microsoft 365. Scout, which Microsoft now calls Autopilot, is an always-on agent that works in the background on schedules, triggers and goals you set.

The names are confusing because Microsoft shipped them in quick succession and renamed one of them. This guide sorts the three layers by what they do, what they need and when each one is the right choice in December 2026.

## What is the difference between Copilot, Cowork and Scout?

Copilot Chat is conversational help, Cowork is delegated execution, and Scout is autonomous work. Each step up adds independence, and with it cost and governance effort.

| | Copilot Chat | Copilot Cowork | Scout (Autopilot) |
|---|---|---|---|
| What it is | Conversational AI for drafting, summarizing and answering | Agentic AI that completes multistep work across Microsoft 365 | Agent that acts on your behalf, also in the background |
| Who starts the work | You, with a prompt | You, with a task, a schedule or an event trigger | You set goals, schedules or triggers, then it runs |
| Speed (per Microsoft) | Seconds to minutes | Minutes to hours | Not documented |
| Where it works | Copilot app, Microsoft 365 apps | Cloud, files in OneDrive and SharePoint, Edge on your device | Desktop app on Windows and macOS (preview); announced as cloud-hosted |
| Local files and shell | No | No local file access | Yes, with approvals |
| Status | Available | Generally available since 16 June 2026 | Frontier preview |
| Licensing and billing | Microsoft 365 Copilot user license | Microsoft 365 Copilot license plus usage in Copilot Credits | Microsoft 365 Copilot and GitHub Copilot Business or Enterprise licenses; no published pricing |

My rule of thumb: if you would ask a colleague a question, use Chat. If you would hand a colleague a to-do list, use Cowork. If you would hire someone to watch something for you every day, that is where Scout fits.

## What is Copilot Chat good for?

Copilot Chat is the layer for fast, single-step help. Microsoft Learn describes it as "a conversation" in which you steer each turn, suited to single-task work such as drafting a document, summarizing a meeting, researching a topic or analyzing data.

The Microsoft 365 Copilot user subscription license covers Chat and Copilot in Word, Excel, PowerPoint, Outlook and Teams at a fixed cost. Nothing runs unless you prompt it, and the work ends with the answer. That makes Chat the cheapest and easiest layer to govern.

## What does Copilot Cowork do that Chat can't?

Cowork completes multistep work across Microsoft 365 by taking action on your behalf. You describe the result, for example an RFP response or a launch kit, and Cowork plans and runs the steps.

Facts that matter for the comparison:

- **Approvals:** Cowork shows an approval prompt before sensitive actions such as sending an email or posting in Teams. You can approve once, approve similar actions for the rest of the conversation, or cancel.
- **Files:** Cowork saves its output to OneDrive and SharePoint. It can't access or edit files stored locally on your device.
- **Recurring work:** Cowork can run scheduled tasks ("Send me a daily briefing every morning at 9 AM") and event-driven tasks when a matching email or Teams message arrives. By default these prepare actions for your approval and run with your permissions.
- **Licensing:** Cowork requires the Microsoft 365 Copilot license and is billed on usage, calculated in Copilot Credits. It is off by default until an admin enables it.

That third point is often missed. So the idea that only Scout works without a prompt is no longer accurate. Cowork's scheduled and event-driven tasks already cover the daily brief and inbox triage scenarios. For setup details, see [What is Copilot Cowork](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/).

## What is Microsoft Scout, and why is it now called Autopilot?

Microsoft Scout is a desktop AI application for Windows and macOS that reads and writes files, runs shell commands, controls a browser, queries Microsoft 365 data and works autonomously in the background. Microsoft introduced it on 2 June 2026 as its first "Autopilot", a category of always-on agents with their own identity.

On 25 September 2026, Microsoft announced that Autopilot, previously called Scout, runs in the tenant with its own identity, memory, computer and workspace, is cloud-hosted and keeps working when you are away. The same post said Autopilot would expand to private preview at the end of that month. The Microsoft Learn documentation still describes the Scout desktop app. Expect the product to change while it is in preview. The wider announcement is covered in [The New Microsoft Copilot: Home, Code and Autopilot Explained](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/).

What the desktop preview can do, according to Microsoft Learn:

- **Autonomous modes:** Heartbeat check-ins every 15 to 120 minutes and automations that run on a schedule or condition.
- **Microsoft 365:** Outlook mail and calendar, Teams meetings and messages, SharePoint Lists and files in OneDrive, SharePoint and Teams. Work IQ connectivity is on by default.
- **Local reach:** Shell commands with a three-tier permission system (auto-approve, prompt, deny), browser automation and sub-agents for parallel tasks.
- **Approvals:** Sensitive actions pause for Approve, Always allow or Deny.

## What do you need to use Scout today?

Scout requires Frontier preview enrollment plus two licenses and admin setup. It is not something a user can switch on alone.

Microsoft Learn lists these prerequisites:

1. Membership in the [Frontier program](https://www.m365.fm/entity/frontier-program/) and acceptance of its terms.
2. Windows 11 or macOS 12 Monterey or later, and a work or school account.
3. A Microsoft 365 Copilot license.
4. A GitHub Copilot Business or Enterprise license, with a GitHub policy that allows the GitHub Copilot app.
5. Local administrator permissions to install apps (on Windows also the latest Visual C++ redistributable), and an admin who has completed the Scout access setup.

Scout processes prompts through GitHub Copilot, so that processing falls under your GitHub Customer Agreement, and your GitHub Copilot admin decides which models Scout can use. Scout isn't available in GCC, GCC High, DoD or sovereign clouds. Microsoft's Scout pages don't publish pricing, so check costs with your licensing contact before a pilot.

## Which layer should you use?

Use the least autonomous layer that does the job. Every step up adds credits, permissions and audit work.

| Your need | Layer |
|---|---|
| Summarize, draft, answer a question now | Copilot Chat |
| Produce a finished deliverable across mail, files and meetings | Cowork |
| A daily brief or reaction to incoming mail in Microsoft 365 | Cowork scheduled or event-driven task |
| Work on local files, shell scripts or web apps without supervision | Scout, if you are in Frontier |

My recommendation: roll out Chat broadly, pilot Cowork with a small group and spending limits, and treat Scout as a governance exercise first. Decide now which actions always need human approval, who may run background agents and how you audit them. Those decisions carry over to whatever Autopilot becomes at general availability.

## Sources

- [Copilot Cowork common questions (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-faq)
- [Get started with Cowork (Microsoft Learn)](https://learn.microsoft.com/copilot/microsoft-365/cowork/get-started)
- [Copilot Cowork is now generally available (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/)
- [Introducing Microsoft Scout (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout/)
- [Introducing the new Copilot with Home, Code and Autopilot (Microsoft blog)](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)
- [Microsoft Scout (Frontier) overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-scout/overview)
- [Get started with Microsoft Scout (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-scout/get-started)
- [Microsoft Scout common questions (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-scout/faq)
- [Admin access overview for Microsoft Scout (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-scout/admin-access-overview)
- [Responsible AI FAQ for Microsoft Scout (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-scout/microsoft-scout-responsible-ai-faq)
- [Choose the right AI tool for the job (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/delegate-work-copilot-cowork/2-choose-right-ai-tool)
