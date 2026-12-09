---
title: "What Is Copilot Cowork? Microsoft 365 Delegation Explained"
summary: "Copilot Cowork is the agentic part of Microsoft 365 Copilot: it plans and carries out multi-step tasks, with approval for sensitive actions. Cost and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [copilot-cowork, copilot, copilot-chat, copilot-credits, copilot-researcher-agent, frontier-program]
video: OI_087U4bOc
video_title: "How Microsoft Copilot Cowork Automates Your Entire Workflow"
video_date: 2026-10-20
keypoints:
  - "Copilot Cowork carries out multi-step tasks across Microsoft 365: it sends mail, schedules meetings, creates files and posts in Teams after you approve each sensitive action."
  - "Cowork for work or school accounts became generally available on 16 June 2026. The built-in App skill still needs the Frontier program."
  - "Users need a Microsoft 365 Copilot license, and admins must enable usage-based billing. Cowork consumes Copilot Credits, priced at $0.01 each on pay-as-you-go."
  - "Access is controlled by spending policies in Copilot > Cost Management, not by the old Cowork agent entry under All Agents."
  - "Cowork can't browse or edit files on your device (uploads and downloads work) or delete files in OneDrive or SharePoint, and in the EU Data Boundary only GPT models are supported."
faq:
  - q: "What is Copilot Cowork?"
    a: "Copilot Cowork is the agentic part of Microsoft 365 Copilot. You describe an outcome, Cowork plans the steps and carries them out across Outlook, Teams, Word, Excel, PowerPoint, OneDrive and SharePoint. It asks for approval before sensitive actions such as sending email or posting in Teams."
  - q: "Is Copilot Cowork still in Frontier?"
    a: "No. Microsoft announced general availability for Microsoft 365 Copilot customers worldwide on 16 June 2026. The built-in App skill still requires the Frontier program; local browser use moved from Frontier to general availability in August 2026. Cowork for personal accounts is in preview."
  - q: "What does Copilot Cowork cost?"
    a: "Users need a Microsoft 365 Copilot license. On top of that, Cowork uses usage-based billing in Copilot Credits. Charges are based on model use, context retrieval, tool calls and runtime. Microsoft lists pay-as-you-go at $0.01 per credit, with the Copilot Credit Pre-purchase Plan (P3) as a discounted option."
  - q: "How do I give users access to Cowork?"
    a: "Enable usage-based billing, then create a spending policy in the Microsoft 365 admin center under Copilot > Cost Management > Configuration, scope it to a security group and select Cowork. Users outside every spending policy that includes Cowork can't use it."
  - q: "Can Cowork use Claude models in the EU?"
    a: "Within the EU Data Boundary, Microsoft says only GPT models are supported in Cowork. Anthropic models are off by default for tenants in the EU, EFTA and UK, and Claude models are currently excluded from the EU Data Boundary."
---

What is Copilot Cowork? It's the part of Microsoft 365 Copilot that does the work instead of describing it. You describe an outcome, and Cowork plans the steps, sends email, schedules meetings, creates Word, Excel, PowerPoint and PDF files and posts in Teams. You approve each sensitive action before it happens. Microsoft built it with Anthropic and integrated the technology behind Claude Cowork into Microsoft 365 Copilot.

Many people still describe Cowork as a Frontier preview. That's outdated. Microsoft announced general availability for Microsoft 365 Copilot customers worldwide on 16 June 2026.

## What can Copilot Cowork do?

Cowork works through built-in skills, on demand, on a schedule or on an event trigger. It runs in the browser at copilot.cloud.microsoft, in Outlook and Teams, and in the Microsoft Copilot desktop and mobile apps. You open Copilot and switch the toggle next to Chat to **Cowork**.

The current Learn page lists these skills: Word, Excel, PowerPoint, OneNote & Notebooks, PDF, Email, Scheduling, Calendar Management, Meetings, Daily Briefing, Enterprise Search, Deep Research, Communications, Adaptive Cards and App. Add custom skills under **Plugins** > **Add** > **New skill**, by uploading a `.md`, `.zip` or `.skill` file, or as `SKILL.md` files in `/Documents/Cowork/skills/` in OneDrive, and admins can deploy plugins from the Microsoft 365 App Store.

Two features set it apart from chat:

- **Scheduled prompts.** "Send me a daily briefing every morning at 9 AM" becomes a recurring run. You manage these on the **Automations** page.
- **Event-driven tasks.** A matching email, a Teams channel or chat message, or (since October 2026) an event from a supported non-Microsoft connector can trigger a task. These default to draft-and-approve and have rate limits Microsoft doesn't quantify.

Tasks run in the cloud and continue in the background, except local browser tasks, which run in Edge on your device.

## How is Copilot Cowork different from Copilot Chat?

Copilot Chat gives you answers and drafts. Cowork delivers completed work, takes actions in Microsoft 365 with your approval and bills in Copilot Credits.

| | Copilot Chat | Researcher / Analyst | Copilot in Excel or Word | Copilot Cowork |
|---|---|---|---|---|
| Output | Answers, drafts, summaries | Cited research report / data analysis report | Edits in the open file | Completed work: sent mail, meetings, files, posts |
| Typical run time | Seconds to minutes | Researcher: under 5 minutes (simple), 10 to 45 (complex) | Seconds to minutes | Minutes to hours |
| Takes actions in Microsoft 365 | No | No | Edits the workbook or document | Yes, with approval |
| Multi-step tasks on a schedule or event trigger | No | No | No | Yes |
| Billing | Included with eligible Microsoft 365 licenses | Included with the Copilot license | Included with the Copilot license | Copilot license plus Copilot Credits |

Researcher is limited to 25 queries per user per month.

My rule of thumb: if the answer is the result, use Chat or Researcher. If someone still has to send, book, file or post something afterward, that's a Cowork task.

## What do you need to use Copilot Cowork?

A Microsoft 365 Copilot license, usage-based billing and a spending policy. In detail, a user needs:

1. A **Microsoft 365 Copilot license**. The GA announcement says Copilot Chat, Researcher, Analyst and custom agents built with Agent Builder are already included in that license. Cowork is not.
2. **Usage-based billing** enabled by an admin. Cowork consumes [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) based on model use, context retrieval, tool calls and runtime. Per the GA announcement, pay-as-you-go is $0.01 per credit.
3. A place in a **spending policy** that includes Cowork.

The **Frontier program** is still needed for the built-in App skill. Local browser use in Microsoft Edge moved from Frontier to general availability in August 2026 and requires Edge on the device. Faculty and staff in education can use Cowork. Students aren't eligible yet. In GCC, Cowork runs within the GCC boundary on GPT models hosted in Azure Government, every action needs approval, only mail and calendar triggers work and Purview features aren't supported yet.

## Copilot Cowork admin controls

- **Access:** Microsoft 365 admin center > **Copilot** > **Cost Management** > **Configuration** > **+ Add spending policy**. Scope it to an Entra ID security group and select **Cowork**. The old **Agents** > **All Agents** > **Cowork** entry is still visible but no longer affects access.
- **Removing access:** remove the user from every spending policy that includes Cowork. A low credit limit doesn't block access.
- **Models:** under **Copilot** > **Settings** you can turn off model families, including Anthropic, scoped to users or groups. That changes which models users see, not whether they can use Cowork.
- **Browsing:** the **Cowork Browsing** tenant setting turns browser use on or off. Edge allow and block lists apply.
- **Compliance:** Cowork inherits the user's permissions. Activity lands in the unified audit log, and Microsoft Purview applies.

One trap: **Auto-apply new services** is on by default for spending policies. A policy written for Cowork may quietly cover future billable services too. Turn it off on pilot policies.

## What can't Copilot Cowork do? Limits to know

- Prompts up to 250,000 characters. Attached files must be smaller than 200 MB.
- Up to 50 custom skills and 25 scheduled prompts.
- It can't browse or edit files on your device. You can upload files and download outputs.
- It can't delete files or folders in OneDrive or SharePoint.
- It can't read encrypted files unless the user has the EXTRACT and VIEW usage rights.
- Microsoft doesn't validate custom skills.
- In the EU Data Boundary, only GPT models are supported. Anthropic models are off by default in the EU, EFTA and UK.

The [Copilot privacy controls article](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/) covers labels, DLP and audit for Cowork.

## How to run a Copilot Cowork pilot

My recommendation: one process, a small group and draft-only approvals first.

Microsoft's pilot guidance asks for a charter (scope, fixed window, baseline, thresholds, decision owner) and ends with go, hold or pivot. I'd add:

- **One process, not "try Cowork".** Pick a recurring multi-step job, like a weekly status update. Measure today's time per case first.
- **Draft-only first.** Don't use "don't ask again" during the pilot. Approval prompts are your quality data.
- **A dedicated security group and spending policy** with per-user limits, alerts and auto-apply turned off. Review credits weekly against accepted outputs, not runs.
- **Clean permissions first.** Cowork acts with the user's access, so oversharing becomes action.
- **Ten to twenty users** from the process owner's team. Our [pilot group guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-pilot-group-users-and-sites/) shows how to pick them.

Expand only when outputs are accepted without major edits at a rate you agreed on beforehand, with zero data incidents. For how Cowork fits next to Code and Autopilot, see [the new Microsoft Copilot explained](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/).

## Related

- [Copilot Cowork](https://www.m365.fm/entity/copilot-cowork/)
- [Copilot Credits](https://www.m365.fm/entity/copilot-credits/)
- [Researcher agent](https://www.m365.fm/entity/copilot-researcher-agent/)
- [Frontier program](https://www.m365.fm/entity/frontier-program/)

## Sources

- [Copilot Cowork overview (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/)
- [Get started with Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/get-started)
- [Use Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
- [What's new in Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/whats-new)
- [Copilot Cowork common questions (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/cowork/cowork-faq)
- [Manage Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/cowork-admin-governance)
- [Pilot, decide, and operate a Copilot Cowork workflow (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/guidance/pilot-decide-operate)
- [Usage-based billing and cost management for Copilot Credits (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/plan/usage-based-billing-overview-copilot-credits)
- [Anthropic as a subprocessor (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connect-to-ai-subprocessor)
- [Researcher agent FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/faq-researcher)
- [Frequently asked questions about Copilot in Excel (Microsoft Support)](https://support.microsoft.com/en-us/office/frequently-asked-questions-about-agent-mode-in-excel-1cfd906d-40b4-46be-8e2d-65b893e28a02)
- [Get started with Analyst (Microsoft Support)](https://support.microsoft.com/en-us/topic/get-started-with-analyst-in-microsoft-365-copilot-ff505b9c-a06c-4be9-b855-69d89b1d25d2)
- [Copilot Cowork is now generally available (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available/)
- [Copilot Cowork: A new way of getting work done (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/2026/03/09/copilot-cowork-a-new-way-of-getting-work-done/)
