---
title: "Dynamics 365 Agents vs Copilot: The Real Difference"
summary: "Dynamics 365 agents vs Copilot: Copilot answers when you ask, agents start from a trigger, act within set rules and hand off to people. Billing differs too."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365, dynamics-365-copilot, autonomous-agent, sales-qualification-agent, sales-order-agent, copilot-credits]
video: 8O5V8MKNU7A
video_title: "Dynamics 365 Agents vs. Copilot: What’s the Real Difference?"
video_date: 2026-10-17
keypoints:
  - "Copilot in Dynamics 365 is an assistant: it answers questions, summarizes and drafts when a user asks it to."
  - "A Dynamics 365 agent starts from a business event, such as a new email or lead, and works on a narrow job within permissions an admin assigns."
  - "The Business Central Sales Order Agent always asks designated users to review and approve outgoing messages before it sends them."
  - "Sales Qualification Agent runs in research-only mode or in research and engage mode, where it sends outreach and follow-up emails on its own."
  - "Agents such as the Sales Order Agent and Sales Qualification Agent are billed by consumption, prepaid or pay-as-you-go."
  - "In Dynamics 365 Sales, the AI capability is unavailable when the consumption quota is depleted, until more capacity is added."
faq:
  - q: "Do I need Copilot Studio to use Dynamics 365 agents?"
    a: "Not to use the prebuilt ones. Agents such as the Sales Qualification Agent or the Business Central Sales Order Agent are configured inside the Dynamics 365 app. Copilot Studio comes in when you build your own agent, and some first-party agents, like the Project Operations Approvals Agent, use a Copilot Studio agent under the hood."
  - q: "What happens to a Dynamics 365 agent when the credits run out?"
    a: "For the Business Central Sales Order Agent, Microsoft states that it stops processing new emails but stays active, then processes the backlog automatically when credits are available again. For Sales agents, the capability is unavailable until more capacity is added, and users get in-app notifications when the quota is low."
  - q: "Can a Dynamics 365 agent overwrite data my team entered manually?"
    a: "It depends on configuration. For the Case Management Agent in Customer Service, the administrator decides whether the agent overwrites manual updates to the fields it maintains or leaves them intact. Audit history shows the AI updates to users who have access to it."
  - q: "Are all Dynamics 365 agents generally available?"
    a: "No. Several are labeled production ready preview in Microsoft's overview, including the Account Reconciliation Agent, the Supplier Communications Agent and the Project Operations Time Entry, Expense and Approvals agents. Check the status of each agent before you plan a rollout."
---

The difference between Dynamics 365 agents and Copilot is who starts the work. Copilot is an assistant that helps when you ask: it summarizes a record, drafts an email or answers a question. A Dynamics 365 agent starts from a business event, works on one narrow job within assigned permissions and rules, and hands exceptions to a person.

Both use the same data and often appear in the same app, so people mix them up. The question that matters is not which one is smarter, but whether the work should wait for a person to ask or start on its own.

## What is the difference between Dynamics 365 agents and Copilot?

Copilot reacts to a user; an agent reacts to an event. Microsoft describes Copilot in Dynamics 365 as a partner that answers questions without you having to search for the information, while agents are described as autonomous: the Sales Close Agent, for example, "manages the end-to-end sales cycle autonomously."

| | Copilot in Dynamics 365 | Dynamics 365 agent |
|---|---|---|
| Starts when | A user asks in the app | A business event happens (new email, new lead, unmatched transaction) |
| Scope | Whatever the user is working on | One defined job, such as lead qualification or order intake |
| Acts on records | Drafts and suggests, the user applies | Creates or updates records within assigned permissions |
| Human role | The user is in the loop the whole time | People set rules, review flagged steps and own the outcome |
| Billing | Check your app license | Consumption-based for agents such as Sales Qualification or Sales Order Agent |
| Example | Summarize a long case before a call | Turn an order email into a sales quote for review |

## When should you use Copilot and when an agent?

Use Copilot when a person already has the record open and needs help with it right now. Use an agent when the work piles up while nobody is looking: a shared inbox, a lead queue, supplier confirmations. If a task needs judgment on every single item, keep it with Copilot and the user. If it repeats with clear rules and a clear owner for exceptions, it is a candidate for an agent.

## What is a Dynamics 365 agent?

A Dynamics 365 agent is an AI component that watches for a defined event, reads the data it is allowed to read, follows the rules you set, takes permitted actions and records what it did. It is not a chatbot: the conversation, if there is one, is only the start of the work on business records.

The Business Central Sales Order Agent shows the pattern clearly. It monitors a mailbox, finds the customer or contact, checks item availability, creates a sales quote and prepares a reply with the quote attached as a PDF. Microsoft states that "the agent always creates a sales quote as the first step, even when the customer asks for an order," and that it "always involves designated Business Central users to review and approve all outgoing messages before it sends them to customers."

The agent also operates within the permissions and profile an administrator assigns. Permissions define which tables it can reach, and the profile defines which pages and actions it can use.

## Which Dynamics 365 agents does Microsoft offer?

Microsoft lists agents in most Dynamics 365 apps. The table covers the ones most teams ask about first.

| App | Agent | Job |
|---|---|---|
| Sales | Sales Qualification Agent | Researches leads, checks fit, prepares or sends outreach |
| Sales | Sales Opportunity Agent | Researches opportunities, flags risks and promising deals |
| Sales | Sales Close Agent | Engages customers, handles objections, drives deals to closure |
| Customer Service | Case Management Agent | Creates, updates, resolves and closes cases |
| Customer Service | Customer Knowledge Management Agent | Turns closed cases into knowledge and fills gaps |
| Contact Center | Quality Evaluation Agent | Assesses interactions against a supervisor-defined framework |
| Business Central | Sales Order Agent, Payables Agent | Order emails to quotes, vendor invoices to drafts |
| Finance | Account Reconciliation Agent | Recommends actions for subledger vs ledger exceptions |
| Supply Chain Management | Supplier Communications Agent | Automates repetitive purchaser tasks based on rules |
| Field Service | Scheduling Operations Agent | Optimizes resource schedules (preview) |

Several of these, including the Account Reconciliation Agent and the Supplier Communications Agent, are labeled production ready preview.

## Does an agent replace the seller or service rep?

No. Microsoft writes that the Sales Qualification Agent "doesn't replace your judgment or decision-making process." In research-only mode it researches leads and drafts outreach that sellers send themselves. In research and engage mode it sends outreach and follow-up emails autonomously and hands leads with purchase intent to sellers, while supervisors are notified about disqualified leads.

The Account Reconciliation Agent follows the same logic in finance. It evaluates exceptions and recommends an action, and the accountant accepts it or picks another, such as Reverse or Link transactions.

My recommendation: start every agent in its most restricted mode (research-only, review before send) and widen it only after you have checked a few weeks of its decisions.

## How are Dynamics 365 agents billed compared with Copilot?

Agents are billed by consumption. Microsoft states that the Sales Order Agent "uses Copilot Credits for AI interactions, which incur charges based on interaction complexity." The Sales documentation bills selected Copilot and agent capabilities by consumption and tracks usage for the Sales Qualification, Opportunity, Close and Recommended Actions agents. You pay through prepaid capacity or pay-as-you-go via an Azure subscription, and prepaid capacity is consumed first.

What happens when capacity runs out differs by app:

- **Dynamics 365 Sales:** the AI capability is unavailable until more capacity is added.
- **Business Central Sales Order Agent:** it stops processing new emails, stays scheduled and works through the backlog when [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) are available again.
- **Copilot Studio environments:** when the tenant reaches 125% of its prepaid capacity, agents in an environment without pay-as-you-go overage can be blocked.

Microsoft advises deactivating the Sales Order Agent when you don't need it, to avoid unintended credit consumption.

## What has to be in place before you turn on an agent?

Clean data, clear rules and narrow access. Dynamics 365 Sales and Customer Service run on [Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/), so duplicate accounts or outdated contacts directly limit what an agent can match.

1. Pick one repeated job with a clear owner and a measurable outcome.
2. Write down what starts the work, what the agent may read and change, and when it must stop.
3. Keep human review on money, contract terms and customer promises.
4. Check the agent's permissions and its activity records, not just its results.
5. Set up the billing model and a budget before activation.

If you need a custom agent instead of a prebuilt one, Copilot Studio is the place to build it; see [Copilot Studio autonomous agents with event triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/). For governing agent identities across the tenant, read [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/copilot/ai-get-started
- https://learn.microsoft.com/en-us/dynamics365/sales/sales-qualification-agent
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-consumption-based-billing
- https://learn.microsoft.com/en-us/dynamics365/business-central/sales-order-agent
- https://learn.microsoft.com/en-us/dynamics365/customer-service/use/use-case-creation-agent
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/acct-rec-agent
- https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
