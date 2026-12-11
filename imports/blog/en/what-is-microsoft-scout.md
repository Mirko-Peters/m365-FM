---
title: "What Is Microsoft Scout? The Agent Now Called Autopilot"
summary: "Microsoft Scout is a Frontier desktop AI agent for Windows and macOS that acts on files, shell, browser and Microsoft 365. Microsoft now calls it Autopilot."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-scout, frontier-program, github-copilot, autonomous-agent, work-iq]
video: W0BdniGM_54
video_title: "Microsoft Scout vs Copilot: What's the Real Difference?"
video_date: 2026-10-16
keypoints:
  - "Microsoft Scout is a desktop AI app for Windows 11 and macOS 12 or later that reads and writes files, runs shell commands, controls a browser and queries Microsoft 365 data."
  - "Microsoft introduced Scout on June 2, 2026, as its first Autopilot. Since September 25, 2026, Microsoft has called it "Autopilot, previously called Scout.""
  - "Scout is a Frontier preview, and users need a Microsoft 365 Copilot license and a GitHub Copilot Business or Enterprise seat."
  - "Admins must pass two gates: Frontier access in the Microsoft 365 admin center, then an Intune policy and an organization-level attestation."
  - "Scout processes prompts through GitHub Copilot and uses the user's GitHub account for token billing."
  - "Sensitive actions such as sending email, running commands or writing files ask for Approve, Always allow or Deny first."
faq:
  - q: "Is Microsoft Scout the same as Windows Autopilot?"
    a: "No. Windows Autopilot is the Intune service for deploying and resetting Windows devices. Autopilot in Copilot, previously called Scout, is an AI agent. Because the names overlap, search results get mixed up, so add "Copilot" or "agent" to your query when you look for the agent."
  - q: "Does Microsoft Scout work on a phone or in Teams mobile?"
    a: "The Scout desktop app does not run on mobile. Microsoft's FAQ says it needs local file system, shell and browser control, which mobile platforms don't offer. However, the June announcement says users interact with Scout in Teams, while the desktop app adds browser, local resources and MCP servers."
  - q: "Can I use Microsoft Scout in GCC or GCC High?"
    a: "No. Microsoft's FAQ states that Scout isn't available in US Government cloud environments, including GCC, GCC High and DoD, or in sovereign and national clouds. Microsoft notes regional availability can change as Scout moves from preview to general availability."
  - q: "Which AI models does Microsoft Scout use?"
    a: "Scout inherits its model catalog from GitHub Copilot. Your GitHub Copilot admin decides which models Scout can use, and Microsoft notes this can include third-party and open-source models, including models from China-based providers. Restrict model providers in GitHub before you roll out Scout."
  - q: "Can I build my own skills for Microsoft Scout?"
    a: "Yes. Place a folder with a SKILL.md file in your skills directory, and Scout picks them up next to the bundled Word, Excel, PowerPoint, Loop and Web Artifacts Builder skills. Microsoft doesn't validate custom skills, so review their output before you rely on them."
---

Microsoft Scout is a desktop AI agent for Windows and macOS that takes action on your behalf. It reads and writes files, runs shell commands, controls a browser, queries your Microsoft 365 data and works in the background on schedules you set. Microsoft introduced Scout in June 2026 as its first Autopilot, and since September 2026 it has called the agent Autopilot.

The rename is why searches for "Microsoft Scout" return mixed answers. This article sticks to what Microsoft documents: what Scout is, how the name changed, what it requires and where its limits are.

## What is Microsoft Scout, in one definition?

Microsoft Scout is a Frontier preview desktop app that carries out tasks you describe in chat and can also run on its own on a schedule or trigger. Microsoft Learn describes it as "a desktop AI application for Windows and macOS that takes action on your behalf".

Three terms are worth knowing:

- **Autopilot** is Microsoft's category for always-on agents that work autonomously, with their own identity, and act on your behalf. Microsoft called Scout the first Autopilot in its June 2026 announcement.
- **Heartbeat** is a background check-in that runs a prompt every 15, 30, 60 or 120 minutes during your configured work hours.
- **Automations** are scheduled, condition-triggered or one-shot tasks that run independently and are managed in the Automations panel.

Scout also uses [Work IQ](https://www.m365.fm/entity/work-iq/) to build context about how you work, according to Microsoft's announcement.

## Is Microsoft Scout now called Autopilot?

Yes. On September 25, 2026, Microsoft wrote: "Autopilot, previously called Scout, is your digital teammate." The June announcement page now carries the note "Microsoft Scout is now Autopilot".

The two descriptions differ in one important way. The Learn documentation, still published under the Microsoft Scout name, describes a local desktop app. The September announcement describes Autopilot as cloud-hosted, so it keeps working while you sleep. It also says Autopilot lives in your tenant with its own identity, memory, computer and workspace. For the wider announcement, see [the new Microsoft Copilot: Home, Code and Autopilot](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/).

A practical rule: when you read "Scout", think of the desktop preview with documented setup steps. When you read "Autopilot", check the date of the source, because at announcement the cloud-hosted version was only expanding to private preview.

## What can Microsoft Scout do?

Scout works across four areas: local files, the shell, a browser and Microsoft 365. Learn lists these capabilities:

| Area | What Microsoft documents |
|---|---|
| Files | Creates, edits and searches Word, Excel, PowerPoint, code and other files in your workspace |
| Commands | Runs shell commands, builds, tests and scripts under a tiered permission system |
| Browser | Navigates pages, fills forms and works with web applications |
| Microsoft 365 | Outlook mail and calendar, Teams meetings and messages, SharePoint Lists, OneDrive and SharePoint files, inbox rules, room booking, meeting transcripts |
| Autonomous work | Heartbeat and automations on schedules or triggers you define |
| Delegation | Sub-agents for research, code review and complex tasks in parallel |
| Memory | Remembers preferences and decisions across conversations |

Bundled skills cover Word, Excel, PowerPoint, Loop and a Web Artifacts Builder for HTML dashboards. Microsoft's starter prompts are practical: "Prepare a brief for my meetings tomorrow" or "Find an open time tomorrow for a 30-minute meeting with Alex."

**Co-Create** lets you and Scout edit the same file at the same time, with changes merged automatically. Co-Create workspaces can be stored in OneDrive or SharePoint.

## What do you need to use Microsoft Scout?

Scout requires Frontier enrollment, two licenses and admin setup on the device. Installing the app alone grants no access.

User prerequisites from Learn:

- Windows 11, or macOS 12 Monterey or later
- A Microsoft 365 work or school account (personal accounts are not supported)
- A Microsoft 365 Copilot license
- A GitHub Copilot Business or Enterprise license
- Local administrator rights to install the app
- On Windows, the latest Microsoft Visual C++ redistributable

Admins must pass two gates. First, turn on Frontier in the Microsoft 365 admin center under **Copilot** > **Settings** > **View all** > **Copilot Frontier**, and allow up to about three hours for the change to propagate. Second, configure an Intune policy that enables sign-in, and complete the attestation and opt-in for the organization. Microsoft asks for that attestation because Scout can route data outside Microsoft 365 to third-party inference paths such as GitHub.

A GitHub seat alone is not enough. The **GitHub Copilot app** policy must be enabled at the enterprise and organization levels, and enterprise settings override organization settings.

## How much does Microsoft Scout cost?

None of the Microsoft pages I checked lists a price for Scout. Scout processes prompts through GitHub Copilot and uses the user's GitHub account for token billing. That processing is governed by the GitHub Customer Agreement, not only by your Microsoft 365 terms. The September announcement lists Autopilot under usage-based billing.

My recommendation: involve the owner of your GitHub enterprise before the pilot starts. GitHub Copilot seats, model policy and token billing for Scout sit there, not in the Microsoft 365 admin center.

## Is Microsoft Scout safe to use?

Before sensitive actions such as sending email, running commands or writing files, Scout asks you to **Approve**, **Always allow** or **Deny**. You can turn whole capability groups on or off (file system, shell, browser, Microsoft 365), set which shell commands auto-approve, and mark sensitive paths that always need approval.

Other documented limits:

- Scout can only reach Microsoft 365 data that your account has access to. Authentication uses your organization's Microsoft 365 credentials.
- External content such as emails, web pages and Teams messages is tagged as untrusted and treated as data, not instructions.
- Heartbeat and automations run under a stricter permission policy than interactive chats.
- Dangerous shell commands are blocked by default.
- Scout can share files with signed-in people but can't create anonymous links or remove existing access.
- Admins can control who uses Scout and turn off background modes through Group Policy and Intune.

My rule of thumb for a pilot: start with read-only tasks such as meeting briefs and inbox summaries, keep "Always allow" off for email and file deletion, and add automations only after a few weeks of clean runs.

## Sources

- [Microsoft Scout (Frontier) overview, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-scout/overview)
- [Get started with Microsoft Scout, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-scout/get-started)
- [Microsoft Scout FAQ, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-scout/faq)
- [Admin access overview for Microsoft Scout, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-scout/admin-access-overview)
- [What's new in Microsoft Scout, Microsoft Learn](https://learn.microsoft.com/en-us/microsoft-scout/whats-new)
- [Introducing Microsoft Scout, Microsoft 365 Blog](https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout/)
- [Introducing the new Copilot with Home, Code and Autopilot, Official Microsoft Blog](https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/)
