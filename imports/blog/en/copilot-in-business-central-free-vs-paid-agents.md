---
title: "Copilot in Business Central: Free Features vs Paid Agents"
summary: "Copilot in Business Central is free with your license for chat, analysis assist and autofill. Agents like the Sales Order Agent bill Copilot Credits per action."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [dynamics-365-business-central, dynamics-365-copilot, sales-order-agent, payables-agent, copilot-credits, business-central-agent-designer]
video: ctCHDep0rQs
video_title: "Copilot in Business Central Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Copilot in Business Central is included with the Business Central license at no extra cost, but Microsoft says fair-use policies or pricing might come later."
  - "Copilot is exclusive to Business Central online and isn't available on-premises or in private cloud."
  - "Copilot inherits the signed-in user's data permissions and can't read more data than that user already has access to."
  - "The Sales Order Agent, Payables Agent and Expense Agent use consumption-based billing in Copilot Credits, with prepaid capacity or pay-as-you-go."
  - "The Payables Agent bills 50 Copilot Credits to process an invoice plus 5 per invoice line, and it never posts documents."
  - "When the Copilot Credit quota is depleted, the AI capability is unavailable until more capacity is added; the Sales Order Agent then pauses new emails and resumes on its own."
  - "Admins can't switch Copilot off as a whole, but they can deactivate single capabilities on the Copilot & agent capabilities page."
faq:
  - q: "Is Copilot in Business Central available on-premises?"
    a: "No. Microsoft states that Copilot is exclusive to Business Central online and isn't available for on-premises or private cloud deployments. Customers running ISV Embed apps also can't use Copilot today because of technical limitations."
  - q: "Can I turn off Copilot in Business Central completely?"
    a: "Not as one switch. Microsoft calls Copilot a system feature that you can't turn on or off. On the Copilot & agent capabilities page, an admin deactivates individual capabilities or grants and denies access per user, and some changes only apply after users sign out and in again."
  - q: "What happens to the Sales Order Agent when Copilot Credits run out?"
    a: "It stops processing new emails but stays active. When credits are available again, it resumes automatically and works through the accumulated backlog. Users get in-app notifications when the quota is low or depleted."
  - q: "Does Copilot in Business Central use my data to train AI models?"
    a: "Microsoft states it doesn't read your prompts or use your data to train AI models without your explicit permission. For customers within the EU Data Boundary, data doesn't move outside that boundary. Where a capability runs in another Azure geography, the Allow data movement toggle decides whether it may."
  - q: "Do employees need a Business Central license to use the Expense Agent?"
    a: "No. Microsoft's AI overview says employees can submit expenses through the web app, email or Copilot chat without needing a Business Central license. The agent's processing is billed in Copilot Credits per expense and per approval policy check."
---

Is Copilot in Business Central free? Partly. Copilot in Business Central is Microsoft's AI assistant built into Business Central online. The assistant features, such as chat, analysis assist, autofill, marketing text and bank reconciliation assist, are included with your Business Central license. The agents, such as the Sales Order Agent and Payables Agent, do work on their own and are billed per use in Copilot Credits.

Below is the map, with the official numbers.

## What is Copilot in Business Central?

Copilot in Business Central is a set of generative AI capabilities that work on the data inside your Business Central environment. Microsoft states it inherits the user's data permissions and "can't read any more data than the user already has access to."

Copilot is exclusive to Business Central online; on-premises and private cloud don't get it. Microsoft also states that Copilot features inside Business Central are unaware of your Microsoft 365 data, and there's no direct connection to Microsoft Copilot. Agents such as the Sales Order Agent and Payables Agent read email only from a mailbox you connect.

Think of three layers:

| Layer | Examples | Who acts | Cost |
|---|---|---|---|
| Copilot features | Chat, analysis assist, autofill, summarize, marketing text, bank reconciliation assist, e-document matching, sales line and item substitute suggestions | The user, with suggestions | Included with the Business Central license |
| Microsoft agents | Sales Order Agent, Payables Agent, Expense Agent (preview) | The agent, with human review | Copilot Credits per action |
| Custom agents | Built with the agent designer in the AI development toolkit (preview) | The agent, within the profile and permissions you assign | Billing events to be announced |

## Which Copilot in Business Central features are free?

Microsoft's FAQ is explicit: "Copilot in Business Central is included with your Business Central license at no extra cost." It adds that "fair-use policies, quotas, or pricing might be introduced later," and there is no minimum number of users.

Included features:

- **Analysis assist:** describe in plain language how a list should be grouped and filtered, and Copilot builds the analysis view.
- **Autofill and summarize:** suggested field values and record summaries.
- **Marketing text suggestions:** item descriptions generated from attributes. Review them before publishing.
- **Bank account reconciliation assist:** proposed matches between bank transactions and ledger entries.
- **E-document matching:** helps match incoming e-document lines to purchase order lines.
- **Chat:** from version 29, Microsoft Copilot replaces the legacy Chat with Copilot. It answers questions about your data with citations that open the source page. It is read-only and can't make changes.

Admins don't install anything. Copilot and agent capabilities are active by default once they're in preview or generally available, and each is controlled on the **Copilot & agent capabilities** page. Users also need the right permissions, for example the **Copilot Sys Features** permission set for chat, autofill, summarize and analysis assist.

## What do the Business Central agents actually do?

Agents take a defined job from start to finish and hand the result to a person for review. If you want the general distinction across Dynamics 365, see [Dynamics 365 agents vs Copilot](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-agents-vs-copilot-difference/).

**Sales Order Agent.** It monitors a shared mailbox, reads customer requests, identifies items, checks availability and creates a sales quote first. With **Send quotes for confirmation** on, the customer confirms before an order exists; with it off, quotes convert directly to orders. Review settings decide which messages a person checks, by default the first message in a conversation from registered senders and all messages from unregistered senders.

**Payables Agent.** It picks up vendor emails, creates an inbound e-document per PDF, identifies the vendor, proposes purchase order matches and drafts an unposted purchase invoice or credit memo. Microsoft states "the agent doesn't post either document type." New vendors it creates stay blocked until someone unblocks them.

**Expense Agent (preview).** It extracts, categorizes and itemizes expenses and applies approval policies.

Start with the Payables Agent if your invoices arrive as clean PDFs, because it never posts and every result lands as a draft you already know how to check.

## How much do Copilot agents in Business Central cost?

Agents use consumption-based billing measured in [Copilot Credits](https://www.m365.fm/entity/copilot-credits/). There are two billing models: prepaid Copilot Credit packs bought in the Microsoft 365 admin center, or pay-as-you-go through an Azure subscription linked to a Power Platform environment. Prepaid capacity is consumed first. Without extra setup, Business Central environments consume Copilot Credit capacity from the default Power Platform environment, which other services on the tenant share.

| Agent step (official rates) | Copilot Credits |
|---|---|
| Sales Order Agent: analyze incoming email | 2 |
| Sales Order Agent: check item availability | 5 |
| Sales Order Agent: create or update sales quote | 5 |
| Sales Order Agent: create or update sales order | 5 |
| Sales Order Agent: generate response email | 2 |
| Payables Agent: process invoice | 50 |
| Payables Agent: process invoice line | 5 |
| Expense Agent (preview): process expense with receipt | 25 |
| Expense Agent (preview): process approval policy per category | 15 |

So a simple order email that gets an availability check, a quote and a reply costs about 14 credits (converting it to an order later adds another 5), and a three-line vendor invoice about 65. Emails without a valid PDF invoice cost nothing for the Payables Agent, and expenses without a receipt cost nothing for the Expense Agent.

Watch capacity in the Power Platform admin center, or in Microsoft Cost Management in the Azure portal for pay-as-you-go. When the quota is depleted, the AI capability is unavailable until more capacity is added.

Run the Agent usage estimator with your real monthly volume of order emails and invoice lines before you buy capacity. Invoice lines, not invoices, drive the Payables Agent bill.

## Can you build your own agent in Business Central?

Yes. The [agent designer](https://www.m365.fm/entity/business-central-agent-designer/) is part of the AI development toolkit. You define instructions in natural language, assign profiles and permissions, start the agent by creating a task, and read execution logs with its inputs, reasoning and outputs. Microsoft describes it as a way to experiment safely with Business Central data in a sandbox before moving to production. There are no built-in triggers yet; automatic triggers need developers using the toolkit's APIs. Billing events for the AI development toolkit will be announced later.

## Which permissions do Business Central agents need?

Agents work within the permissions and profile the admin assigns. Creating an agent needs the **Configure All Agents** permission, which the **AGENT - ADMIN** set grants. Users who work agent tasks need **Manage Agent Tasks**, which the **D365 Agent** permission set grants (included in **D365 Basic**). **Agent - Diagnostics** is optional and only for admins who must see what the agent saw in log entries.

Treat an agent like a new hire: the smallest profile that does the job, a named supervisor and a regular look at its logs and credit use. For another way to give AI access to Business Central data, see the [Business Central MCP server setup guide](https://www.m365.fm/community/u/mirko-p/blog/business-central-mcp-server-setup-and-connection-guide/).

## Sources

- https://learn.microsoft.com/dynamics365/business-central/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/business-central/ai-in-bc
- https://learn.microsoft.com/dynamics365/business-central/enable-ai
- https://learn.microsoft.com/dynamics365/business-central/chat-with-copilot
- https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/tenant-admin-center-manage-consumption-billing
- https://learn.microsoft.com/en-gb/Dynamics365/business-central/payables-agent
- https://learn.microsoft.com/en-ie/dynamics365/business-central/sales-order-agent-setup
- https://learn.microsoft.com/en-us/dynamics365/release-plan/2025wave2/smb/dynamics365-business-central/envision-prototype-custom-ai-agents-using-agent-designer
