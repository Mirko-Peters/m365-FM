---
title: "What Is Dynamics 365 Customer Service? Parts, Plans, Fit"
summary: "Dynamics 365 Customer Service is Microsoft's case-based support app: cases, knowledge, SLAs, routing and Copilot in one system. Parts, plans and when it fits."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dynamics-365-customer-service, dynamics-365-case-management, copilot-service-workspace, unified-routing, knowledge-article, dynamics-365-contact-center]
video: DPJltHLxaS0
video_title: "Dynamics 365 Customer Service: The Ultimate Guide for 2024"
video_date: 2026-12-10
keypoints:
  - "Dynamics 365 Customer Service is a Microsoft business application that tracks customer issues as cases and adds knowledge, SLAs, routing, Copilot and analytics around them."
  - "Copilot Service workspace is the primary multisession app for service representatives. Copilot Service admin center is where channels, routing and representative experiences are configured."
  - "Since February 2025, Customer Service Hub is no longer available for new organizations with Enterprise licenses. It stays supported for existing organizations and Professional licenses."
  - "Microsoft's pricing page lists Teams integration, Copilot, unified routing, portals and workflow automation for Enterprise, not for Professional."
  - "Customer Service Premium adds Contact Center capabilities to Enterprise: self-service bots and IVR, live and persistent chat on messaging channels, and a voice channel."
  - "Enterprise and Professional users can't be mixed on the same instance, as per contractual agreement."
  - "My rule of thumb: if you can't say who owns a customer request and how long it has waited, you need a case system, not a better inbox."
faq:
  - q: "Is Dynamics 365 Customer Service the same as Dynamics 365 Contact Center?"
    a: "No. Customer Service is built around the case record: tracking, knowledge, SLAs and routing of work. Contact Center covers digital and voice conversations such as live chat, messaging, IVR and calls. Customer Service Premium includes both, while Contact Center can also be licensed on its own."
  - q: "Do AI agents in Customer Service cost extra?"
    a: "Usually yes. Microsoft's pricing page says agents require Copilot Credits, sold separately, for Professional and Enterprise. Premium includes a base capacity of Copilot Credits. The Copilot features inside the workspace, such as case summaries and email drafts, are listed as part of Enterprise."
  - q: "Can I start with Professional and upgrade later?"
    a: "Yes, but plan the switch per environment. Microsoft states that Enterprise and Professional users can't be mixed on the same instance, so an upgrade usually moves the whole support team at once. Check the Dynamics 365 Licensing Guide before you buy."
  - q: "Which app do service representatives use every day?"
    a: "New Enterprise organizations get Copilot Service workspace, a multisession app for cases and conversations. Customer Service Hub is a single-session app that is still supported for existing organizations and for Professional licenses, but not available for new Enterprise organizations since February 2025."
  - q: "Do customers need a license to use a self-service portal?"
    a: "Customers don't use Customer Service licenses. The portal is a Power Pages site connected to the same knowledge base and case data, and Microsoft lists portals as part of Customer Service Enterprise. Check the Dynamics 365 Licensing Guide for portal capacity before launch."
---

Dynamics 365 Customer Service is Microsoft's business application for customer support. It tracks every customer issue as a case and builds knowledge articles, service-level agreements (SLAs), routing, Copilot and analytics around that record. Representatives work in Copilot Service workspace. Admins configure channels, routing and representative experiences in Copilot Service admin center.

This guide explains the building blocks, the three license plans and when the product is the right choice. Routing, email automation and Contact Center have their own deep dives, so this article stays at the "what is it and do I need it" level.

## What is Dynamics 365 Customer Service?

Dynamics 365 Customer Service is a case management system with support channels, automation and AI on top. The case is the center: one record per customer issue, with every email, call, note and task attached to it.

The typical problem it solves is fragmentation. Email sits in Outlook, calls go through a separate phone system, the knowledge base is another tool, and a customer who writes and then calls has to tell the story twice. Customer Service puts these interactions on one case timeline. Its data lives in Microsoft Dataverse, which Microsoft points to for working with Customer Service data programmatically.

Microsoft Learn lists these core capabilities:

- Track customer issues through cases and record all related interactions
- Share answers in a knowledge base
- Route work items with unified routing
- Manage conversations across channels, including voice
- Create and track SLAs and define service terms through entitlements
- Collaborate with experts in Microsoft Teams
- Use Copilot features and autonomous agents
- Manage performance through reports and dashboards

## What are the building blocks of Dynamics 365 Customer Service?

The product has five building blocks: cases, knowledge, routing and SLAs, Copilot and agents, and the apps people work in.

**Cases.** A [case](https://www.m365.fm/entity/dynamics-365-case-management/) is the record of one customer issue from first contact to resolution. Details on states, merging and parent-child cases are in [Dynamics 365 case management: features, licenses, limits](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-case-management-features-licenses-limits/).

**Knowledge.** [Knowledge articles](https://www.m365.fm/entity/knowledge-article/) are authored, reviewed and published in the app and found from the case. The same base can feed a customer portal. See [Dynamics 365 knowledge management explained](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-knowledge-management-explained/).

**Routing and SLAs.** [Unified routing](https://www.m365.fm/entity/unified-routing/) assigns cases and conversations to queues and representatives. SLA KPIs such as First Response track deadlines and trigger actions on warning and failure.

**Copilot and agents.** Copilot summarizes cases and conversations, drafts emails, generates resolution notes and proposes knowledge drafts. Autonomous agents go further: the Case Management Agent automates the case lifecycle (create, update, resolve, close) and is available in Customer Service only. The Customer Knowledge Management Agent extracts knowledge from closed cases, the Customer Intent Agent discovers intents from cases and conversations, and the Quality Evaluation Agent assesses interactions against a framework supervisors define.

**Apps.** [Copilot Service workspace](https://www.m365.fm/entity/copilot-service-workspace/) is the multisession app for representatives. Copilot Service admin center configures channels, routing and representative experiences in one place. Customer Service Hub is the older single-session app.

| Building block | What it does | Who uses it |
|---|---|---|
| Cases | One record per customer issue, with full activity timeline | Representatives |
| Knowledge base | Reviewed answers, shared with portals | Representatives, authors, customers |
| Unified routing and SLAs | Assigns work, tracks response and resolution deadlines | Admins, supervisors |
| Copilot and AI agents | Summaries, drafts, autonomous case and knowledge work | Representatives, supervisors |
| Copilot Service workspace and admin center | Daily work and configuration | Representatives, admins |

## Which Dynamics 365 Customer Service license do you need?

Most teams need Enterprise, because routing, Copilot and Teams integration aren't part of Professional. Microsoft's pricing page lists three per-user plans, all shown per user per month, paid yearly.

| Plan | Price on Microsoft's US page | What it adds |
|---|---|---|
| Professional | $50.00 | Case management, knowledge management including authoring, Microsoft 365 interoperation, Power BI |
| Enterprise | $105.00 | Teams integration, Copilot, multisession, unified routing, analytics, portals, Power Apps and Power Automate, workforce management |
| Premium | $195.00 | Everything in Enterprise plus self-service bots and IVR, live and persistent chat on messaging and social channels, voice |

Three licensing facts matter more than the prices:

1. **No mixing.** Microsoft Learn states that, as per contractual agreement, you can't mix Enterprise and Professional users on the same instance.
2. **Agents use credits.** For Professional and Enterprise, agents require Copilot Credits, sold separately. Premium includes a base capacity.
3. **Hub vs workspace.** Since February 2025, Customer Service Hub is no longer available for new organizations with Enterprise licenses. Professional customers can still use it. Copilot Service workspace requires Enterprise.

Voice and chat channels are the [Dynamics 365 Contact Center](https://www.m365.fm/entity/dynamics-365-contact-center/) part of the portfolio. Premium bundles them; Contact Center is also sold on its own.

## Do you need Dynamics 365 Customer Service?

It makes sense when support requests need ownership, deadlines and history that survive staff changes. It's oversized when a few people answer a handful of emails a day.

Signals that you need it:

- You promise response times in contracts and need to prove you met them.
- Several teams, such as billing and technical support, work requests for the same customers.
- Customers contact you on more than one channel about the same issue.
- You already run Dynamics 365 Sales or other Dataverse apps and want one customer record.
- You want AI to draft replies and knowledge from real case data instead of generic text.

Signals that it's too early:

- One shared mailbox and a small team handle everything without missed requests.
- Nobody asks for reports on volume, resolution time or SLA compliance.
- There is no one to own configuration: queues, routing rules, SLAs and knowledge reviews need an admin.

My recommendation: start with cases, email-to-case and one SLA, then add routing and Copilot once the case data is clean. Copilot summaries and drafts are only as good as the case notes behind them. For the email side, see [Automate email triage in Dynamics 365 Customer Service](https://www.m365.fm/community/u/mirko-p/blog/automate-email-triage-dynamics-365-customer-service/).

## What are common mistakes when implementing Dynamics 365 Customer Service?

The most common mistake is buying Professional and then planning routing and Copilot that only Enterprise includes. The second is treating it as a ticket inbox and skipping the knowledge base, which leaves Copilot and the knowledge agent with little to work from.

A third is copying the Copilot Service workspace app to customize it. Multisession works only in the original app, so customize through experience profiles, forms and views instead. Details are in [Copilot Service workspace explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-service-workspace-sessions-inbox-vs-hub/).

My rule of thumb: if you can't say who owns a customer request and how long it has waited, you need a case system, not a better inbox.

## Sources

- [Welcome to Dynamics 365 Customer Service (Microsoft Learn)](https://learn.microsoft.com/dynamics365/customer-service/overview)
- [Dynamics 365 Customer Service pricing (Microsoft)](https://www.microsoft.com/en-us/dynamics-365/products/customer-service/pricing)
- [Overview of AI agents and Copilot features (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/use/overview-ai-agents-copilot-features)
- [Autonomous service agents in Dynamics 365 (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/administer/autonomous-agents-overview)
- [FAQ about Customer Service Hub removal (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/faq-csh-removal)
- [Move from Customer Service Enterprise to Professional (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/move-cs-enterprise-cs-professional)
- [Copilot Service workspace overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/csw-overview)
- [System requirements for Copilot Service workspace (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/customer-service-workspace-system-requirements)
- [Define service-level agreements (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements)
