---
title: "Automate Email Triage in Dynamics 365 Customer Service"
summary: "Automate email triage in Dynamics 365 Customer Service with record creation rules, email classification, unified routing and Copilot drafts a person reviews."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [dynamics-365-customer-service, email-to-case, unified-routing, dynamics-365-queue, copilot-service-workspace]
video: 4uJa8vDWu-c
video_title: "The Night the Emails Died   Anatomy of an AI Cleanup"
video_date: 2026-10-20
keypoints:
  - "Email triage in Dynamics 365 Customer Service has three layers: case creation from email, routing to the right person, and a reply draft."
  - "Automatic record creation and update rules turn emails that arrive in a monitored queue into cases, and a rule for email needs a queue before it can be activated."
  - "Email classification, generally available since June 2026, uses AI to evaluate each incoming email before a case is created."
  - "Unified routing assigns work by skills, capacity and presence, and representatives must use Copilot Service workspace to receive that work."
  - "Copilot drafts email replies from case context, knowledge articles and up to five trusted domains, and Microsoft tells users to review every draft before sending."
  - "Unified routing and Copilot in Customer Service are listed for Enterprise and Premium, not for Professional."
faq:
  - q: "Can I route the email itself instead of creating a case?"
    a: "Yes. Microsoft documents a second path where server-side synchronization creates the email record and queue item, and a record workstream with intake rules routes it. In that setup you must make sure the representative's capacity is released after work on the email is done, otherwise representatives look busy when they aren't."
  - q: "Does every email to the support mailbox still become a case?"
    a: "Not if you use email classification. Before it, the system created a case for every email sent to a monitored mailbox. Now you can define categories, classify incoming emails and use the assigned category as a condition in your record creation rules, so newsletters or out-of-office replies don't open cases."
  - q: "Can Copilot send replies on its own?"
    a: "The Copilot email feature for representatives produces a draft in the editor. The representative can refine it with up to five follow-up prompts, adjust length and tone in English, and then decides whether to send it. Microsoft's guidance is to always review the response before sending it to the customer."
  - q: "What replaced routing diagnostics in unified routing?"
    a: "Routing diagnostics was deprecated on May 9, 2024, and Microsoft set March 31, 2026 as the removal date. Microsoft recommends conversation diagnostics in Azure Application Insights instead, which requires a managed environment."
  - q: "Do I need the Case Management agent for this?"
    a: "No. Record creation rules, unified routing and Copilot drafts work without it. The Case Management agent adds AI prediction of case fields on email-created cases and runs on Copilot Credits, which Professional and Enterprise buy separately while Premium includes base capacity."
---

You automate email triage in Dynamics 365 Customer Service with three layers: automatic record creation rules that turn each email into a case, unified routing that sends the case to the best-suited representative by skills and capacity, and Copilot, which drafts the reply that a person reviews and sends. Email classification can filter out noise before any case exists.

The order matters: routing and drafts are only as good as the case data underneath, so build the layers one after another.

## What does automated email triage in Dynamics 365 look like?

Automated email triage in Dynamics 365 Customer Service is the chain from a shared support mailbox to a ready-to-send answer, without a person sorting the inbox by hand. Each layer has its own feature and its own admin page.

| Layer | Feature | What it does | Who stays in control |
|---|---|---|---|
| 1. Intake | Automatic record creation and update rules | Turns emails in a monitored queue into cases | Admin defines conditions |
| 1a. Filter | Email classification | AI evaluates each email before a case is created | Admin defines categories |
| 2. Routing | Unified routing | Classifies work and assigns it by skills, capacity, presence | Admin defines rules |
| 3. Reply | Copilot email drafting | Drafts a reply from case context and knowledge | Representative reviews and sends |
| Optional | Case Management agent | Predicts and updates case fields with AI | Admin defines update rules |

The setup order I recommend:

1. Create automatic record creation rules so each email in the support queue becomes a case.
2. Turn on email classification so newsletters and out-of-office replies don't open cases.
3. Configure unified routing so cases reach representatives by skills and capacity.
4. Enable Copilot email drafting so representatives start from a draft instead of a blank editor.

## How do you create cases from email automatically?

Automatic record creation and update rules (often called ARC rules) monitor a queue and create a case for each matching email. You manage them in the Copilot Service admin center under **Customer Support > Case Settings > Automatic record creation and update rules > Manage**.

The rules that matter in practice:

- For email you must link the rule to a queue before you can activate it.
- Each rule needs at least one condition. Rule items run in order, and the first match creates the case, so later items aren't evaluated.
- The **Advanced** settings decide whether unknown senders get a contact and a case, whether a valid entitlement is required, and how long to wait after a case is resolved before a new email opens a new case.
- Rules run as Power Automate flows. **Save and open in Power Automate** lets you extend them.
- The modern rules aren't supported on premises.

My rule of thumb: start with one rule per mailbox and a short list of conditions. Every extra condition is a place where an email silently falls through.

## How do you stop every email from becoming a case?

Turn on email classification. Before it, the system created a case for every email sent to a monitored mailbox. Microsoft announced general availability on June 3, 2026.

You define categories with a name and a description, set scope conditions for which emails are evaluated, enable classification, and then use the assigned category as a condition in your record creation rules. Microsoft recommends simulation mode to test accuracy against historical emails before going live.

If you need more control, Microsoft's guidance shows an AI Builder prompt inside the routing flow that reads the email body and returns a category from your own list, written back to a case column. My recommendation: use built-in classification first, and only build a custom prompt when your categories need business rules the built-in feature can't express.

## How does unified routing assign email cases?

Unified routing sends each work item to the best-suited queue and representative. Microsoft describes two stages: classification, where rules and machine learning models add information such as skills, and assignment, where work is prioritized and assigned by skills, availability and workload.

For record queues, two assignment methods matter:

- **Highest capacity** assigns to the representative with the most free capacity who has the required skills and an allowed presence. Ties are broken by round robin.
- **Advanced round robin** rotates through matching representatives. The initial order follows when each person was added to the queue, and it then updates with every assignment.

**Least active** is for voice and messaging only. **No auto assignment** keeps work in the queue for people to pick, which is the manual triage you're trying to replace.

Three limits catch teams during setup:

- Representatives must use the Copilot Service workspace app to receive work through unified routing. For background, see [Copilot Service workspace explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-service-workspace-sessions-inbox-vs-hub/).
- You can't configure a mailbox for advanced queues. My workaround: keep the mailbox on a basic queue for intake and route the created case into advanced queues.
- The default assignment methods ignore operating hours. You need a custom method with the `is_working` operator for that.

## How does Copilot draft email replies for service representatives?

Copilot drafts a reply from the case context and, if enabled, from internal knowledge articles and up to five trusted domains. The representative picks a prompt such as **Resolve customer's problem**, **Request more information** or **Empathize with feedback**, or writes a custom one.

Admins turn it on in the Copilot Service admin center under **Copilot for questions and emails > Manage**, with **Help pane - Write an email**. Knowledge sources are off by default for drafting. By default Copilot uses Case Title, Case Description, Customer Contact, Subject, Case Notes and Email Content.

Microsoft's instruction is direct: always review the response before sending. My recommendation: treat the representative as the editor, and measure how often drafts are sent with few edits. That number tells you whether your knowledge articles are good enough. For the knowledge side, see [Dynamics 365 knowledge management explained](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-knowledge-management-explained/).

## Which licenses do you need for automated email triage?

Microsoft's Customer Service pricing page lists unified routing and Copilot in Customer Service for Enterprise and Premium, not for Professional. The Case Management agent requires Copilot Credits sold separately on Professional and Enterprise, while Premium includes base capacity. Microsoft refers to the Dynamics 365 Licensing Guide for exact unified routing rights.

| Plan | Unified routing | Copilot in Customer Service | Case Management agent |
|---|---|---|---|
| Professional | Not listed | Not listed | Copilot Credits needed |
| Enterprise | Included | Included | Copilot Credits needed |
| Premium | Included | Included | Base capacity included |

More on plans and case basics in [Dynamics 365 case management: features, licenses, limits](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-case-management-features-licenses-limits/).

## How do you check why a case went to the wrong person?

Use conversation diagnostics in Azure Application Insights. The older routing diagnostics page was deprecated in May 2024 with removal set for March 31, 2026. Conversation diagnostics requires a managed environment. When a case lands wrong, find the rule that sent it and fix the rule, not the person.

See also the [email-to-case](https://www.m365.fm/entity/email-to-case/) and [unified routing](https://www.m365.fm/entity/unified-routing/) entity pages.

## Sources

- [Automatically create or update records (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/automatically-create-update-records)
- [Set up unified routing for email records (Microsoft Learn)](https://learn.microsoft.com/en-gb/dynamics365/customer-service/administer/configure-routing-for-email-records)
- [Email classification in Dynamics 365 Customer Service (Microsoft Dynamics 365 blog)](https://www.microsoft.com/en-us/dynamics-365/blog/it-professional/2026/06/03/email-classification-dynamics-365-case-quality/)
- [Route or deflect cases using AI Builder (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/guidance/resources/cs-ai-case-deflection)
- [Overview of unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/overview-unified-routing)
- [Assignment methods for queues (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/assignment-methods)
- [FAQ about unified routing (Microsoft Learn)](https://learn.microsoft.com/en-au/dynamics365/customer-service/administer/unified-routing-faqs)
- [Use Copilot to draft emails (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/contact-center/use/use-copilot-email)
- [Enable Copilot email features (Microsoft Learn)](https://learn.microsoft.com/en-ie/dynamics365/contact-center/administer/copilot-email-enable)
- [Set up Case Management agent (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/set-up-autonomous-case-agents)
- [Deprecations in Customer Service (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/deprecations-customer-service)
- [Dynamics 365 Customer Service pricing (Microsoft)](https://microsoft.com/en-us/dynamics-365/products/customer-service/pricing)
