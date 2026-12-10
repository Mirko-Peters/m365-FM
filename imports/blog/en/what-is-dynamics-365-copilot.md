---
title: "What Is Dynamics 365 Copilot? A Plain-Language Guide"
summary: "What is Dynamics 365 Copilot? AI help inside Dynamics 365 apps that summarizes records, answers data questions and drafts replies, within your own access."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [dynamics-365-copilot, dynamics-365, dynamics-365-sales, dynamics-365-customer-service, dynamics-365-business-central, dataverse]
video: h4oDri_KdKI
video_title: "What is Dynamics 365 Copilot? The Complete Beginner's Guide"
video_date: 2026-10-21
keypoints:
  - "Dynamics 365 Copilot is the set of AI features built into Dynamics 365 apps such as Sales, Customer Service, Finance and Business Central."
  - "Most Copilot help falls into three jobs: summarizing records, answering questions about business data and drafting text such as emails."
  - "Copilot in Dynamics 365 Sales can only get information from records and files that the signed-in user has access to."
  - "Sales, Customer Service and Customer Insights run on Dataverse, so Copilot features of model-driven apps are available across these apps."
  - "Copilot features differ by app: there is no single Copilot that works the same way in every Dynamics 365 app."
  - "Microsoft says Business Central Copilot suggestions can contain mistakes, so human review is required before text is published."
faq:
  - q: "Is Dynamics 365 Copilot the same as Microsoft 365 Copilot?"
    a: "No. Copilot in Dynamics 365 works inside the business apps and their records. Microsoft 365 Copilot works across Outlook, Teams, Word and Excel. Some Dynamics 365 features connect the two, such as the Sales agent in Microsoft 365 Copilot, which Microsoft says will become the preferred way to access Copilot assistance in Dynamics 365 Sales."
  - q: "Do I need a separate license for Copilot in Dynamics 365?"
    a: "Microsoft's feature pages don't name a separate add-on. They point to the Dynamics 365 licensing guide for the requirements of each app. Agents are a different case: selected Copilot and agent capabilities, such as the Sales Qualification Agent, use consumption-based billing."
  - q: "Why don't I see Copilot in my Dynamics 365 app?"
    a: "In most apps an administrator has to turn it on first. For Customer Service, the admin enables AI-powered Copilot features in the Power Platform admin center and opts in within the Copilot Service admin center. Copilot chat in model-driven apps also has to be enabled by an administrator before it appears."
  - q: "Does Microsoft train its AI models on my Dynamics 365 data?"
    a: "Microsoft states that it doesn't use your customer data to train Copilot or its AI features unless you consent, and that it doesn't share your data with OpenAI. Separate, optional data sharing for improving Dynamics 365 and Power Platform Copilot features can be turned on in the Power Platform admin center."
---

Dynamics 365 Copilot is the set of AI features built into Microsoft's Dynamics 365 business apps. It summarizes records such as leads, cases and orders, answers questions about the business data you are allowed to see, and drafts emails, notes and product texts. It doesn't replace the app or make decisions; it helps you read and act on records faster.

The name causes confusion because "Copilot" sits on many Microsoft products. Copilot in Dynamics 365 is not one single assistant: its features differ by app, it is separate from Microsoft 365 Copilot, and it is not the same thing as a Dynamics 365 agent.

## What is Dynamics 365 Copilot in simple terms?

Dynamics 365 Copilot is an AI assistant that works on the records inside Dynamics 365 apps. Microsoft describes Dynamics 365 as combining "intelligent AI agents, Copilot experiences, and built-in AI capabilities across ERP and CRM."

Two terms help. **CRM** (customer relationship management) covers sales, service and marketing: leads, accounts, opportunities, cases. **ERP** (enterprise resource planning) covers the operations behind each customer order: stock, purchase orders, invoices, payments. Copilot exists on both sides, but it looks different in each app.

Most Copilot help falls into three jobs:

1. **Summarize:** turn a long record history into a short status.
2. **Answer:** respond to a plain-language question about data in the app.
3. **Draft:** propose an email, a resolution note or a product description that a person checks.

## What does Copilot do in each Dynamics 365 app?

Copilot features depend on the app. Microsoft's feature overview lists different capabilities for each one.

| App | Typical Copilot features | Agents in the same app |
|---|---|---|
| Sales | Record summaries, recent changes, meeting preparation, email assistance, news updates, answers from SharePoint documents | Sales Qualification, Sales Opportunity, Sales Close |
| Customer Service | Ask a question, case and conversation summaries, draft emails and chat replies, knowledge drafts | Case Management, Customer Knowledge Management |
| Field Service | Natural language questions, work order summaries, form fill assistance | Scheduling Operations Agent (preview) |
| Finance and operations apps | Generative help, workflow history summary, chat with finance and operations data | Account Reconciliation, Supplier Communications (production ready preview) |
| Business Central | Item marketing text, bank reconciliation, e-document to PO line mapping, record summaries, chat | Sales Order Agent, Payables Agent |
| Customer Insights | Segment creation, email creation, content rewriting, Q&A on data | None listed |

In **Sales**, Copilot is described as "an AI assistant in Dynamics 365 Sales that helps sales teams be more productive and efficient in their daily work." A seller with a call in ten minutes asks for a summary of an opportunity and its recent changes instead of reading every activity.

In **Customer Service**, representatives can respond to questions, compose emails, draft chat responses and summarize cases and conversations. A representative who takes over a case reads the summary instead of asking the customer to repeat the story.

In **finance and operations apps** and **Business Central**, chat answers come from the business data the user has access to in the app. In finance and operations apps, the workflow history summary adds AI-generated summary text to the Workflow history page.

## How is Dynamics 365 Copilot different from Microsoft 365 Copilot?

Dynamics 365 Copilot works close to business records and processes. Microsoft 365 Copilot works close to email, meetings and documents in Outlook, Teams, Word and Excel.

The two meet in a few places. Customer Service offers chat with case data through Microsoft 365 Copilot, and Sales offers the Sales agent in Microsoft 365 Copilot. Microsoft states that "the Sales agent will become the preferred way to access Copilot assistance in Dynamics 365 Sales." If you are unsure which Microsoft 365 product you have, see [Microsoft Copilot vs Microsoft 365 Copilot](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-vs-microsoft-365-copilot-difference/).

My rule of thumb: if the question is about a customer, order or case record, start in the Dynamics 365 app. If it is about what was said in a meeting or an email thread, start in Microsoft 365 Copilot.

## What is the difference between Copilot and agents in Dynamics 365?

Copilot helps when a user asks; an agent works on a defined job under rules the business sets. The Sales Qualification Agent, for example, researches leads, checks whether they fit and sends outreach emails, while the Business Central Sales Order Agent analyzes customer request emails and creates sales quotes, with designated users reviewing outgoing messages.

Agents such as these use consumption-based billing: in Sales through prepaid capacity or pay-as-you-go, in Business Central through Copilot Credits with a billing model set up first. Plan a budget before activation. Start with Copilot to learn how good your data is, then move repeatable work to agents.

## What data can Dynamics 365 Copilot see?

Copilot uses the data the signed-in user can already reach. Microsoft states that "Copilot in Dynamics 365 Sales can only get information from records and files that the signed-in user has access to." A seller can't use Copilot to read a restricted account.

Sales, Customer Service and Customer Insights are model-driven apps that run on [Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/). On this shared platform, Copilot features of model-driven apps are available across these apps, and Copilot chat there answers questions about Dataverse table data. Since Copilot only uses records the user can access, Dataverse security roles also shape what it can show.

Microsoft also states that it doesn't use your customer data to train Copilot or its AI features unless you provide consent, and that it doesn't share your data with OpenAI.

## How do you turn on Copilot in Dynamics 365?

An administrator usually enables it per environment and app. Microsoft's feature pages don't name a separate Copilot add-on; they point to the Dynamics 365 licensing guide for each app's requirements. For Customer Service, the admin selects **Enable AI-powered Copilot features** in the Power Platform admin center, then opts in under **Copilot settings** in the Copilot Service admin center. By default, only users with the Customer Service Representative role can use these features.

Copilot chat in model-driven apps also has to be enabled by an administrator before users see it. In Business Central, an admin configures an environment for features such as marketing text suggestions. Availability depends on geography and language: Sales Copilot responses in unsupported languages come back mixed with English.

## What are the limits of Dynamics 365 Copilot?

Copilot output is a draft, not a decision. About Business Central marketing text, Microsoft writes that suggestions "can, in some cases, contain mistakes and even inappropriate text, so human oversight and review are required."

Practical limits to plan for:

- **Data quality:** duplicate accounts or empty fields lead to weak summaries.
- **Feature status:** some features, such as AI work order update in Field Service, are still in preview.
- **Scope:** Copilot in one app doesn't know the records of an app the user can't access.
- **Promises:** a draft can sound polite and still promise the wrong discount or date.

My recommendation: treat every Copilot answer like work from a new colleague. Use it for summaries, meeting preparation and first drafts, and never let it decide a refund, a payment or a contract term on its own. For more ideas on everyday use across Microsoft 365, read [Microsoft 365 Copilot use cases for everyday work](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-use-cases-for-everyday-work/), and find related topics on the [Dynamics 365 Copilot entity page](https://www.m365.fm/entity/dynamics-365-copilot/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/copilot/ai-get-started
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-copilot-features
- https://learn.microsoft.com/en-us/dynamics365/business-central/ai-overview
- https://learn.microsoft.com/en-us/power-apps/user/use-copilot-model-driven-apps
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-consumption-based-billing
- https://learn.microsoft.com/en-us/dynamics365/business-central/sales-order-agent
- https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy
