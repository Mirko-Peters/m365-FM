---
title: "Dynamics 365 Omnichannel Explained: Now Part of Contact Center"
summary: "Dynamics 365 Omnichannel explained: Microsoft now documents it under Contact Center, with chat, voice, SMS and social in one workspace and unified routing."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dynamics-365-omnichannel, dynamics-365-contact-center, dynamics-365-customer-service, unified-routing, copilot-service-workspace]
video: "xW70Pfdd-Z0"
video_title: "Dynamics 365 Omnichannel: Fix Your Customer Support Strategy"
video_date: 2026-10-31
keypoints:
  - "Microsoft Learn now documents the former Omnichannel for Customer Service capabilities under Dynamics 365 Contact Center, which extends Dynamics 365 Customer Service."
  - "Dynamics 365 Contact Center connects live chat, voice, SMS, Microsoft Teams and social channels such as Facebook and LINE, plus custom messaging channels."
  - "Unified routing works in two stages: classification adds information to a work item, assignment matches it to skills, availability and workload."
  - "Representatives receive work through unified routing only in the Copilot Service workspace app. Unified routing isn't supported in Unified Service Desk."
  - "A conversation moves through Open, Active, Waiting, Wrap-up and Closed. Closed conversations can't be reopened by representatives."
  - "Smart assist case and knowledge suggestions haven't been supported since June 2, 2025. Copilot now summarizes conversations and drafts responses."
faq:
  - q: "Is Omnichannel for Customer Service discontinued?"
    a: "No. The capabilities continue in Dynamics 365 Contact Center, and Learn still uses the old name in places, for example in the cookie note on the introduction page. What Microsoft retired are older pieces around it, such as the original Omnichannel agent app, Omnichannel on Unified Service Desk and several channels like WeChat and Telegram."
  - q: "Can Dynamics 365 Contact Center work without Dynamics 365 Customer Service?"
    a: "Yes. Microsoft describes Contact Center as working with Dynamics 365 Customer Service or with the CRM solution of your choice. Learn articles label the variants Contact Center embedded and Contact Center standalone. Each channel user needs the licenses described in the Dynamics 365 Licensing Guide."
  - q: "Which channels were removed from Omnichannel?"
    a: "WeChat, SMS through Telesign, and Telegram and Kik custom messaging were removed on October 8, 2024. Google's Business Messages was removed after Google discontinued it. Apple Messages for Business has been deprecated since July 17, 2026 and will be removed from Copilot Service admin center at a future date."
  - q: "Do I need Azure Communication Services for voice?"
    a: "For first-party voice and SMS in production, yes. The Contact Center system requirements list Azure Communication Services as required for those channels. Browsers must also allow third-party cookies, because presence and authentication depend on them."
  - q: "Can supervisors use real-time analytics to rate individual agents?"
    a: "Microsoft states the real-time dashboard must not be used for employment decisions such as compensation, rewards or seniority. Use it to steer queues and staffing during the day. Customers are also responsible for telling users that communications might be monitored or recorded."
---

Dynamics 365 Omnichannel, officially Omnichannel for Customer Service, is now documented by Microsoft under Dynamics 365 Contact Center. It brings live chat, voice, SMS, Microsoft Teams and social messaging into one agent workspace, routes each conversation to the right queue and representative, and keeps the transcript linked to the customer and case. The capabilities live on; only older pieces around them were retired.

The goal: a customer may switch from chat to phone, but the service team still sees one story. Below you'll find what the product is called today, which channels it supports, how routing and the agent workspace work, which parts Microsoft has retired, and where the limits are.

## What is Dynamics 365 Omnichannel today?

Microsoft now documents these capabilities under Dynamics 365 Contact Center. Learn describes it as "a robust application that extends the power of Dynamics 365 Customer Service" that connects customers "through channels like Live Chat, voice, and SMS."

The introduction page now carries the [Dynamics 365 Contact Center](https://www.m365.fm/entity/dynamics-365-contact-center/) title, while its URL and cookie note still say Omnichannel for Customer Service. Learn doesn't announce a formal rename, but older videos, blog posts and admin screens often use the old name for the same capabilities.

Learn articles apply to two variants, **Contact Center embedded** and **Contact Center standalone**. The system requirements describe voice, chat and digital messaging in Contact Center "with Dynamics 365 Customer Service or with the customer relationship management (CRM) solution of your choice." Microsoft calls it "a Copilot-first, cloud-based product" with conversation summaries, IVR, AI agents and sentiment analysis.

## Which channels does Dynamics 365 Omnichannel support?

Contact Center supports chat, SMS, voice, Microsoft Teams and social channels such as Facebook and LINE. You can also build custom messaging channels.

Channels change over time, so check the deprecation list before you plan:

| Channel or component | Status on Microsoft Learn |
|---|---|
| Live chat, voice, SMS, Teams, Facebook, LINE | Supported |
| Apple Messages for Business | Deprecated since July 17, 2026, removal planned |
| WeChat, SMS (Telesign), Telegram, Kik | Removed on October 8, 2024 |
| Google's Business Messages | Removed after Google discontinued it |
| Omnichannel for Customer Service agent app | Deprecated April 2023, support ended June 2024 |
| Omnichannel on Unified Service Desk | Removed from all environments by October 2025 |
| Omnichannel dashboards in Copilot Service workspace | Deprecated December 1, 2025, support ended December 1, 2026 |

For first-party voice and SMS in production, Azure Communication Services is required. Browsers must not block third-party cookies, because agent and supervisor presence depend on them.

## How does routing work in Dynamics 365 Contact Center?

Routing in Contact Center is handled by [unified routing](https://www.m365.fm/entity/unified-routing/), which directs "an incoming work item to the best-suited queue and customer service representative." It runs in two stages.

1. **Classification:** rules and machine learning models add information to the work item, for example the topic a customer picked in the chat or their preferred language.
2. **Assignment:** the work item is prioritized and assigned based on "the nature of work, related entities, skills, and the current state of the workforce in terms of availability and workload."

A queue is a waiting line for one type of work, such as billing or delivery. A skill is a label for what a representative can handle, such as a product line or a language. Presence (available, busy, away) and capacity decide whether someone can take new work right now.

When a conversation lands with the wrong team, the representative can transfer it. When they just need one answer from an expert, a consult brings that person in without handing the customer off. Learn calls this "in-session consults."

My rule of thumb: build routing on three or four queues and a handful of skills first. Add more only when a real queue problem shows you need it.

## What does the agent see in the workspace?

Representatives work in the [Copilot Service workspace](https://www.m365.fm/entity/copilot-service-workspace/), the multisession app for representatives. Learn states that representatives "must use the Copilot Service workspace app only to be assigned work through unified routing."

Each conversation opens as a session next to the customer record, earlier cases and activities. The tools Learn lists include "contextual customer identification, real-time notification, integrated communication," knowledge search and case creation. Because contacts and cases are Dataverse records, the [Dataverse beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) helps if the data model is new to you.

**Quick replies** are predefined messages created under **Support experience > Productivity > Quick replies** in Copilot Service admin center. They support slugs such as `{FirstName{Customer}}` and need one version per language, because the admin center doesn't translate them.

**Copilot** can respond to questions, summarize cases and conversations, draft chat responses and compose emails. Summarize conversations is available in Copilot Service workspace only. Respond to questions, compose an email, and summarize cases and conversations are generally available only in North America and in preview in the other supported regions.

One correction to older material: Smart assist case and knowledge suggestions have not been supported since June 2, 2025, and automatic summaries of ongoing conversations ended on April 16, 2025. Plan with Copilot and knowledge search instead.

## What happens to a conversation after it ends?

Learn defines five states for a conversation:

- **Open:** in the queue, not yet assigned.
- **Active:** assigned to a representative and using their capacity.
- **Waiting:** only for asynchronous and persistent chat. It frees capacity until the customer replies.
- **Wrap-up:** after **End**, for notes and customer updates. The workstream decides whether wrap-up blocks capacity, for a custom time from 30 seconds to 60 minutes.
- **Closed:** representatives "can't reactivate or reopen closed conversations."

Context only follows the customer if the conversation is linked to the right contact or case. An unknown website visitor stays unknown until the representative matches or creates a contact. My recommendation: make "link to contact, then to case" a required wrap-up step, not a suggestion.

## What can supervisors see in Dynamics 365 Contact Center?

Supervisors use the real-time analytics dashboard in Copilot Service workspace to watch volume, service levels, capacity and sentiment. It covers Summary, Voice, Agents, Ongoing conversation, Backlog conversation, Bot and Proactive Engagement reports, plus Intent group and User group reports in Contact Center only.

From the Ongoing conversation report, supervisors can assign, transfer or force-close conversations. Reports are prefiltered to the queues the supervisor is signed in to, and conversations fully resolved by Copilot agents aren't included.

## Sources

- [Introduction to Dynamics 365 Contact Center](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/introduction-omnichannel)
- [Dynamics 365 Contact Center overview](https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/overview-contact-center)
- [System requirements for Dynamics 365 Contact Center](https://learn.microsoft.com/en-us/dynamics365/contact-center/implement/system-requirements-contact-center)
- [Deprecations in Customer Service](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/deprecations-customer-service)
- [Overview of unified routing](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/overview-unified-routing)
- [Conversation states](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/oc-conversation-state)
- [Create quick replies](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/create-quick-replies)
- [Configure Copilot features](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-copilot-features)
- [Overview of the real-time analytics dashboard](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/intro-realtime-analytics-dashboard)
