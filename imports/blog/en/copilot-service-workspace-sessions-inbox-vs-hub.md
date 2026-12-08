---
title: "Copilot Service workspace explained: sessions, inbox and Hub"
summary: "Copilot Service workspace, called Customer Service workspace in older docs, is the multisession Dynamics 365 agent app: nine sessions, 10 tabs each."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-service-workspace, dynamics-365-customer-service, unified-routing, dynamics-365-omnichannel, knowledge-article]
video: q4khFTPKwbo
video_title: "Dynamics 365 Customer Service Workspace   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Copilot Service workspace is a multisession Dynamics 365 app where service representatives work on several cases and conversations in one window."
  - "Representatives can work on up to nine sessions at once and open up to 10 tabs inside each session."
  - "Customer Service Hub is a single-session app. Since February 2025, new organizations with Enterprise licenses can't access it."
  - "Each user needs a Dynamics 365 Customer Service Enterprise subscription, and the app runs in the latest three releases of Edge or Chrome."
  - "The productivity pane offers Smart assist, knowledge article search, scripts with macros and screen recording, all enabled through experience profiles."
  - "Copilot Service workspace isn't supported on mobile devices, Unified Service Desk or Dynamics 365 Customer Engagement (on-premises)."
faq:
  - q: "Is Customer Service workspace the same app as Copilot Service workspace?"
    a: "Yes, both names describe the same multisession agent app. Microsoft Learn now uses the name Copilot Service workspace, while older videos, blog posts and some environments still show Customer Service workspace. The admin app is called Copilot Service admin center."
  - q: "Can I still use Customer Service Hub with an Enterprise license?"
    a: "Existing organizations can keep using it. Microsoft still supports it for them and for license types other than Enterprise, such as Customer Service Professional. Since February 2025, the Hub is hidden for new organizations with Enterprise licenses. Microsoft documents an environment variable, msdyn_AllowCSHAppHide, that existing Enterprise customers can change to show the Hub for testing."
  - q: "Can I copy the Copilot Service workspace app and customize the copy?"
    a: "You can, but you lose multisession. Microsoft states that multisession capabilities work only in the Copilot Service workspace app itself, not in a custom app or a copy of it. Customize through experience profiles, forms and views instead."
  - q: "Why does my workspace go back to the home page after a browser refresh?"
    a: "Without session restore, a refresh or reconnect reloads only the home page. An admin can turn on Session restore under Miscellaneous > New and upcoming features in Copilot Service admin center. It restores cases, accounts and their tabs, and brings back chats and calls once presence has loaded."
  - q: "Does the workspace need unified routing?"
    a: "Not to open cases in sessions, but automatic assignment of cases and conversations depends on it. Microsoft notes that unified routing isn't enabled by default if only Customer Service is installed, so an admin has to provision it first."
---

Copilot Service workspace is the multisession agent app in Dynamics 365 Customer Service. It's the same app that older documentation calls Customer Service workspace. It lets service representatives work on up to nine sessions at once, each with up to 10 tabs, so every customer issue keeps its case, contact, product and knowledge article together. It replaces the single-session Customer Service Hub and requires a Dynamics 365 Customer Service Enterprise license for each user.

This guide explains how sessions and tabs work, what the inbox and productivity pane do, how work reaches a representative, and when the Hub still makes sense. If Dataverse is new to you, start with [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/), because every case and tab in the workspace is a Dataverse record.

## What is Copilot Service workspace (also called Customer Service workspace)?

Copilot Service workspace is a Dynamics 365 model-driven app where representatives handle several cases and conversations in a single browser window, using sessions and tabs. On top of that, Microsoft adds Smart assist suggestions, scripts and macros, and optional Copilot features.

Two names point to the same app. Microsoft Learn now uses [Copilot Service workspace](https://www.m365.fm/entity/copilot-service-workspace/), while many older resources say Customer Service workspace. Learn itself still shows the old name in places, for example in the heading for the deprecated Customer Service workspace layout and in some page URLs. The legacy layout was removed in October 2023, so anything you see today uses the current layout.

The workspace is where representatives work, not where rules are made. Queues, channels, routing, profiles and Copilot settings live in a separate app, the Copilot Service admin center.

## How do sessions and tabs work in Copilot Service workspace?

A session is a container for one piece of work, such as a case or a chat. Tabs are the records you open inside that session. Microsoft's limit is nine sessions, with up to 10 tabs in each session.

A practical example: a representative opens a case about a broken coffee machine. That starts a session. Selecting the customer opens the contact as a second tab, the product record as a third, and a troubleshooting article as a fourth. When a second customer calls, a new session opens, so notes and replies can't land on the wrong case.

Two details matter in daily use:

- **Unsaved changes:** closing a session doesn't save the case for you. Save notes and emails before you close.
- **Session restore (preview):** without it, a browser refresh reloads only the home page. With it enabled, cases, accounts and their tabs reopen, focus returns to the last tab, and chats and calls come back after presence loads. Cross-browser restore and consult conversations aren't supported.

My rule of thumb: if your representatives regularly hit the nine-session limit, the problem is usually routing or capacity, not the app.

## Copilot Service workspace vs Customer Service Hub: what's the difference?

Customer Service Hub is the older app without multisession, so parallel work usually means extra browser windows. Copilot Service workspace keeps that parallel work in one window. Microsoft is removing the Hub and recommends that all customers migrate.

| | Copilot Service workspace | Customer Service Hub |
|---|---|---|
| Working style | Multisession: up to 9 sessions, 10 tabs each | Single session, extra browser windows |
| Inbox | Yes, if enabled in the experience profile | Not listed as a Hub feature |
| Copilot conversation summaries | Yes, when an admin enables Copilot | No, workspace only |
| New Enterprise organizations | Default app since February 2025 | Hidden, not accessible |
| Existing orgs and Professional licenses | Available with Enterprise | Still supported |
| Admin tasks | Copilot Service admin center | Service Management area is deprecated |

## What do you need to use Copilot Service workspace?

Microsoft's system requirements list a Dynamics 365 Customer Service Enterprise subscription for each user of the workspace. Teams on Customer Service Professional use the Hub, which Microsoft still supports for them.

The workspace isn't supported on mobile devices, Unified Service Desk or Customer Engagement on-premises, and it needs one of the latest three releases of Microsoft Edge or Google Chrome. Multisession only works in the original app, not in a copy or a custom app.

## What does the inbox in Copilot Service workspace show?

The inbox shows the cases, conversations and records assigned to the signed-in representative. It's meant for fast, high-velocity tasks, and a representative can promote an inbox item to a regular session when it needs more time.

Supported work includes live chat, asynchronous chat, cases, email, tasks, voice and other records that use unified routing. For asynchronous conversations, the inbox handles SMS, persistent chat, Facebook, WeChat, LINE, WhatsApp and Teams. An admin turns it on per experience profile under **Support experience > Workspaces > Experience profiles** in Copilot Service admin center, and only for custom profiles.

## Which tools are in the productivity pane?

The productivity pane is an auxiliary work area that can be expanded or collapsed, and its state is kept per session. It holds four tools:

- **Smart assist** suggests related cases and knowledge articles in real time.
- **Knowledge article search** finds [knowledge articles](https://www.m365.fm/entity/knowledge-article/) without leaving the case.
- **Scripts and macros** guide representatives step by step, and macros run prepared actions. In the out-of-box app, you must create a custom profile before you can enable scripts.
- **Screen recording** records the representative's screen, automatically during voice calls if an admin enables it, or manually from the pane.

When Copilot is enabled, representatives can also summarize cases and conversations, ask Copilot questions and compose emails. Some of these features are generally available only in North America and in preview in other regions. My recommendation: treat every draft as a draft. The representative checks facts, promises and tone before anything reaches the customer.

## How does work reach a representative in the workspace?

Work arrives through [unified routing](https://www.m365.fm/entity/unified-routing/), which sends each incoming item to the best-suited queue and representative. It runs in two stages: classification adds information through rules or machine learning, and assignment matches skills, availability and workload.

Three settings decide who gets what:

- **Presence:** built-in assignment methods only consider representatives whose presence matches an allowed presence in the workstream.
- **Capacity profiles:** they define how much work of a type a representative can take. When the limit is reached and assignment blocking is on, presence switches to Busy-DND and no new work arrives. Admins can block extra work while someone is on a phone call.
- **Assignment method:** Highest capacity, Advanced round robin and Least active push work to people. **No auto assignment** keeps items in the queue so representatives pick them from their inbox.

Unified routing isn't enabled by default when only Customer Service is installed. If work doesn't show up in the workspace, check provisioning, queue membership and presence before you blame the app.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/csw-overview
- https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/customer-service-workspace-system-requirements
- https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/customer-service-hub-user-guide-basics
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/faq-csh-removal
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/csw-productivity-pane
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-inbox
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/enable-session-restore
- https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/cs-admin-center
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/overview-unified-routing
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/provision-unified-routing
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/capacity-profiles
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/assignment-methods
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-copilot-features
