---
title: "Microsoft 365 Copilot vs Copilot Studio: What's the Difference?"
summary: "Microsoft 365 Copilot vs Copilot Studio: one is the AI assistant in Word, Excel and Teams, the other the low-code tool to build agents. When to use which."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [copilot, copilot-studio, copilot-credits, copilot-chat, power-platform]
video: m3X2iiIP8aY
video_title: "Microsoft Copilot vs. Copilot Studio: What’s the Real Difference?"
video_date: 2026-12-02
keypoints:
  - "Microsoft 365 Copilot is a per-user add-on license that brings Copilot into Word, Excel, PowerPoint, OneNote, Outlook and Teams."
  - "Copilot Studio is a graphical, low-code studio for building and managing AI agents and workflows."
  - "Microsoft 365 Copilot uses web data and organizational data through Microsoft Graph, scoped to the user's permissions."
  - "Copilot Studio included with Microsoft 365 Copilot lets licensed users build and use internal agents at no additional cost."
  - "Publishing agents to external channels, or serving users without a Microsoft 365 Copilot license, needs a standalone Copilot Studio plan."
  - "Copilot Studio bills in Copilot Credits: 1 for a classic answer, 2 for a generative answer, 5 for an agent action, 10 for tenant graph grounding."
  - "Copilot Studio enforcement starts when a tenant reaches 125% of its prepaid capacity, and blocked agents stop responding."
faq:
  - q: "Do I need a Copilot Studio license if we already have Microsoft 365 Copilot?"
    a: "Not for internal agents used by people who have a Microsoft 365 Copilot license. Microsoft's pricing page says the Copilot Studio included with Microsoft 365 Copilot lets licensed users build and use internal agents. You need a standalone plan once you publish to outside channels or unlicensed users start using the agent."
  - q: "Do Copilot Studio agents consume Copilot Credits for Microsoft 365 Copilot users?"
    a: "For employee-facing use, no. The billing rates table shows 'No charge' when the agent is used by a Microsoft 365 Copilot licensed user under that user's authenticated identity. Microsoft Learn notes fair usage limits and excludes agents powered by the Microsoft Copilot harness from this inclusion."
  - q: "Can users without a Microsoft 365 Copilot license use my Copilot Studio agent?"
    a: "Yes, but their usage is billed in Copilot Credits from a prepaid pack, the pre-purchase plan or pay-as-you-go. Copilot Chat users without a Microsoft 365 Copilot license can use declarative agents grounded in instructions and public websites at no extra cost. Agents that access shared tenant data, such as SharePoint content, are billed on metered pay-as-you-go consumption and are turned off by default for these users."
  - q: "What happens when a Copilot Studio agent runs out of credits?"
    a: "Microsoft Learn states that enforcement is triggered when a tenant reaches 125% of its prepaid capacity. Blocked agents stop responding, even mid-conversation, and most users see a message that the agent reached its usage limit. Users signed in with a Microsoft 365 Copilot license might not be blocked."
  - q: "Is Agent Builder the same as Copilot Studio?"
    a: "No. Agent Builder is the guided way to configure declarative agents inside Microsoft 365 Copilot, without external actions. Copilot Studio adds workflows, integrations, publishing channels and lifecycle management. Pick Agent Builder for simple internal helpers and Copilot Studio when the agent must act on other systems."
---

Microsoft 365 Copilot vs Copilot Studio comes down to using versus building. Microsoft 365 Copilot is the AI assistant you license per user and work with inside Word, Excel, PowerPoint, Outlook and Teams. Copilot Studio is the low-code tool where you build your own agents and workflows. You don't always pay twice: internal agents used by Microsoft 365 Copilot licensed users are included, while external channels and unlicensed users bill Copilot Credits.

## What is the difference between Microsoft 365 Copilot and Copilot Studio?

Microsoft 365 Copilot is a product you use. Copilot Studio is a platform you build with.

**Microsoft 365 Copilot** is an add-on license for a person. With it, the user gets "the full experience of Copilot in Word, Excel, PowerPoint, and OneNote", and Copilot Chat in Outlook and Teams. Microsoft Learn describes it as using "both web and organizational data via Microsoft Graph", with access "scoped by user permissions".

**Copilot Studio** is, in Microsoft's words, "a graphical, low-code studio for building and managing AI-powered agents and workflows". An agent follows instructions you write, uses knowledge sources you connect and calls tools to take action. You publish it to Microsoft Teams, Microsoft Copilot, websites, mobile apps and other channels.

| | Microsoft 365 Copilot | Copilot Studio |
|---|---|---|
| What it is | AI assistant inside Microsoft 365 apps | Low-code studio for building agents and workflows |
| Who works with it | Each licensed employee | Makers, Power Platform teams, IT |
| Data | Microsoft Graph and web, scoped to the user | Knowledge sources, connectors and tools you configure |
| Who the result serves | The licensed user | Employees or customers, depending on channel |
| Billing | Per-user add-on license | Copilot Credits (packs, pre-purchase plan or pay-as-you-go) |
| Admin home | Microsoft 365 admin center | Power Platform admin center |

If you mix up Microsoft Copilot (the consumer app) with Microsoft 365 Copilot, read [Microsoft Copilot vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-microsoft-365-copilot-difference/) first.

## When should you use Microsoft 365 Copilot vs Copilot Studio?

Use Microsoft 365 Copilot when the work happens in documents, mail and meetings of one person. Use Copilot Studio when a process needs the same answer or action for many people, or must reach systems outside Microsoft 365.

My rule of thumb:

- **Drafting, summarizing, searching your own work data:** Microsoft 365 Copilot. No build needed.
- **A simple internal helper grounded in a few SharePoint sites:** Agent Builder inside Microsoft 365 Copilot. The [Agent Builder vs Copilot Studio comparison](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/) covers that step.
- **An agent that submits requests, calls connectors or runs flows:** Copilot Studio. Microsoft Learn says to use Copilot Studio "when you need its workflow, integration, publishing, or application lifecycle capabilities".
- **An agent for customers on a website or another external channel:** Copilot Studio with a standalone plan.

A typical example is an internal HR agent. It answers policy questions from SharePoint, looks up data and submits a leave request through a connector. The first two parts could live in a declarative agent. The third needs Copilot Studio.

## Is Copilot Studio included in Microsoft 365 Copilot?

Yes, for internal agents. Microsoft's pricing page says the "Copilot Studio that's included with Microsoft 365 Copilot lets the licensed users build and use internal agents" at no additional cost.

The billing rates table on Microsoft Learn spells out the condition. Employee-facing use of Copilot Studio agents is included in the Microsoft 365 Copilot user subscription license "when the user of the agent is licensed with Microsoft 365 Copilot, and the agent operates using the authenticated Microsoft 365 Copilot USL user's identity." Three limits apply:

- The inclusion is subject to fair usage limits.
- It does not apply to agents powered by the Microsoft Copilot harness.
- For agent flows, it covers only runs started by the *When an agent calls the flow* trigger while a licensed user talks to the agent.

A standalone Copilot Studio plan is needed when you publish agents to external channels such as websites or apps, or when users without a Microsoft 365 Copilot license use the agent. The Copilot Studio trial license lets you test in the test chat panel, but you can't publish the agent.

## Can you use Copilot Studio without Microsoft 365 Copilot?

Yes. Copilot Studio is also sold on its own, and agents built with it can serve people who have no Microsoft 365 Copilot license. Their usage is billed in Copilot Credits from a prepaid pack, the pre-purchase plan or pay-as-you-go.

## How does Copilot Studio billing work?

Copilot Studio bills in Copilot Credits, pooled across the tenant rather than assigned to a person. Each feature has a fixed rate:

| Feature | Copilot Credits |
|---|---|
| Classic answer | 1 |
| Generative answer | 2 |
| Agent action | 5 |
| Tenant graph grounding for messages | 10 |
| Agent flow actions (per 100 actions) | 13 |

Charges stack. Microsoft's own example: a grounded answer to one complex prompt can use 12 Copilot Credits, 10 for tenant graph grounding and 2 for the generative answer. You buy credits as capacity packs of 25,000 Copilot Credits at $200.00 per pack per month (as listed on Microsoft's pricing page), through a pre-purchase plan, or pay-as-you-go, where you pay only for the credits your agents use in the month. Unused prepaid credits don't carry over.

Model the credit cost of an agent before you build it. The same agent costs very different amounts depending on whether it answers from scripted topics or grounds every reply in tenant data.

### What happens when the credits run out?

Enforcement is triggered when a tenant reaches 125% of its prepaid capacity. Blocked agents stop responding, including in a conversation already in progress, and most users see "This agent is currently unavailable. It has reached its usage limit." Microsoft Learn adds that users signed in with a Microsoft 365 Copilot license might not be blocked.

Admins can set a monthly limit per agent in the Power Platform admin center under **Licensing** > **Copilot Studio** > **Manage Agents**. That limit doesn't stop agent flows the agent calls, because flows are billed and checked separately. The [Copilot Studio billing audit guide](https://www.m365.fm/community/u/mirko-p/blog/audit-copilot-studio-billing-capacity-governance-controls/) shows where to watch consumption.

## Which one should you start with?

Start with Microsoft 365 Copilot for the people who spend their day in documents and mail. Then build Copilot Studio agents for the processes those people repeat.

Build your first Copilot Studio agent for employees who already have a Microsoft 365 Copilot license. Their usage is included, the agent sees only what they may see, and you learn how credits behave before you open an external channel that always bills. For the wider picture of Copilot licensing, see the [Microsoft 365 Copilot entity page](https://www.m365.fm/entity/copilot/) and the [Copilot Studio entity page](https://www.m365.fm/entity/copilot-studio/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-365-copilot/microsoft-365-copilot-overview
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/overview
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/copilot-studio-experience
- https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing
- https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
- https://www.microsoft.com/en-us/microsoft-365-copilot/pricing/copilot-studio
- https://learn.microsoft.com/copilot/manage/manage-agents-copilot-chat
