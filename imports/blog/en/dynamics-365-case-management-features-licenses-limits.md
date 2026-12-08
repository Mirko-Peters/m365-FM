---
title: "What Is Dynamics 365 Case Management? Features, Licenses, Limits"
summary: "Dynamics 365 case management tracks each customer issue as one case record from first contact to resolution, with queues, SLAs, routing and knowledge articles."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-case-management, dynamics-365-customer-service, unified-routing, email-to-case, dynamics-365-queue, knowledge-article]
video: KD6z20wJpoU
video_title: "Dynamics 365 Case Management: The Complete Beginner's Guide"
video_date: 2026-10-20
keypoints:
  - "A case is one record for one customer issue. One customer can have many cases, and each case collects its own emails, calls, notes and tasks."
  - "Case management is included in Customer Service Professional ($50), Enterprise ($105) and Premium ($195) per user per month, paid yearly, on Microsoft's US price list."
  - "Microsoft's pricing page lists unified routing and Copilot in Customer Service for Enterprise and Premium, not for Professional."
  - "Since February 2025, new organizations with Enterprise licenses get Copilot Service workspace instead of Customer Service Hub."
  - "A case is either active, resolved or canceled. Merging closes the merged case as Canceled with the status reason Merged."
  - "Parent and child cases stay two levels deep: a child case can't have its own child, and a parent can't be a child of another case."
faq:
  - q: "Can I use case management without Dynamics 365 Customer Service licenses?"
    a: "Case management is a feature of Dynamics 365 Customer Service, and Microsoft's pricing page lists it in the Professional, Enterprise and Premium plans. Users who work cases need one of those licenses. Check the Dynamics 365 Licensing Guide for read-only and team member rights before you plan around cheaper licenses."
  - q: "Can I mix Customer Service Professional and Enterprise users?"
    a: "Not on the same instance. Microsoft Learn states that, as per contractual agreement, Enterprise and Professional users can't be mixed in one instance. Pick the plan per environment, which usually means picking it for the whole support team."
  - q: "Can a resolved case be edited or reopened?"
    a: "Resolved cases can't be edited in the UI. A representative can reopen the case to continue work, and the case resolution history keeps earlier resolutions visible. An API call or Power Automate flow can update resolved cases only if the service configuration allows updates for resolved and canceled cases."
  - q: "Why doesn't Copilot show a case summary?"
    a: "Two settings must be on: Copilot case summary and Related record summary. Copilot also skips the summary when the source case fields hold fewer than 38 words in English. A case with only a short title and a one-line description won't get a summary."
  - q: "Is Dynamics 365 Contact Center the same as case management?"
    a: "No. Contact Center ($110 per user per month, paid yearly) covers digital and voice channels such as live chat, voice and IVR. Case management is the record-keeping side in Customer Service. Customer Service Premium bundles both."
---

Dynamics 365 case management is the part of Dynamics 365 Customer Service that tracks each customer issue as one case record, from first contact to resolution. The case holds the customer, the problem, every email and call, the response deadline and the final fix, so anyone who picks it up sees the full story.

This guide explains what a case contains, how cases reach the right people, which license you need, and where the feature has limits that matter in practice. If you're new to the data platform underneath, read [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) first.

## What is a case in Dynamics 365 Customer Service?

A case is one record for one service issue that needs an answer or a fix. One customer can have several open cases, and each case can have many activities, such as emails, phone calls, tasks and appointments.

When an agent creates a case, the main fields are:

- **Case title** and **description**: what happened, in plain words.
- **Customer**: a lookup to an account (the company) or a contact (the person).
- **Subject**: groups the case with similar cases and related knowledge articles.
- **Product**, **priority**, **origin** (the channel it came from) and **case type**.
- **Entitlement**: the customer's support agreement. If the entitlement has an SLA, that SLA applies to the case.

In Copilot Service workspace, agents create a case from the Customer Service Representative Dashboard with **New Case**. In Customer Service Hub the path is **Service > Cases > New Case**.

## What features does Dynamics 365 case management include?

Microsoft Learn lists ten building blocks:

| Feature | What it does | Typical use |
|---|---|---|
| Cases | One record per service issue | "Charged twice for annual plan" |
| Activities | Emails, calls, tasks linked to the case | Full history for a handoff |
| Entitlements | Support terms, like a contract | Warranty or prepaid support hours |
| Knowledge articles | Shared, reviewed answers | Password reset steps |
| Queues | Shared work trays per team | Billing, technical, returns |
| Copilot case summaries | Short brief of title, customer, subject, product, priority, type, description | Fast start after a handoff |
| SLAs | Timers for promises like first response or resolve by | 1-hour reply, 2-day fix |
| Record creation and update rules | Turn incoming activities into cases | Shared support mailbox to case |
| Routing rules | Send cases to a queue or user | Product cases to product team |
| Business process flows | Stages agents follow | Intake, diagnosis, resolution |

Record creation rules handle email, social activities, tasks, phone calls, appointments, service activities and custom activities. For email you must link the rule to a queue before you can activate it, and the modern rules aren't supported on premises.

## How do cases get routed to the right queue?

Cases arrive through record creation rules or manual entry, land in a queue, and routing rules decide which queue or person gets them. Agents can also pick from a queue, or a lead can assign a case directly.

There are two levels. Basic routing works for cases only. [Unified routing](https://www.m365.fm/entity/unified-routing/) routes any record type and adds skill- and capacity-based assignment, for example sending French-language cases to French-speaking agents. Existing queues migrate automatically when you switch to unified routing.

My rule of thumb: start with one queue per team and two or three routing rules. Add skills and capacity only after you see where cases actually pile up.

## How much does Dynamics 365 case management cost?

Case management isn't sold on its own. It comes with Dynamics 365 Customer Service, and Microsoft's US price list (December 2026, per user per month, paid yearly) shows three plans:

| Plan | Price | Case management | Unified routing | Copilot in Customer Service |
|---|---|---|---|---|
| Customer Service Professional | $50.00 | Included | Not listed | Not listed |
| Customer Service Enterprise | $105.00 | Included | Included | Included |
| Customer Service Premium | $195.00 | Included | Included | Included, with base Copilot Credit capacity |

Knowledge management, including authoring, is in all three plans. The Customer Intent, Customer Knowledge Management, Case Management and Quality Evaluation agents need Copilot Credits, sold separately, unless you buy Premium, which includes base capacity. Dynamics 365 Contact Center ($110) is a separate product for live chat, voice and IVR.

Two licensing rules catch people out. You can't mix Professional and Enterprise users on the same instance. And Microsoft points to the Dynamics 365 Licensing Guide for the exact SKU rights for unified routing and SLA actions, so check it before you sign.

My recommendation: Professional fits a small team that works email cases with simple queues. Once you need routing by skill or Copilot summaries, budget for Enterprise from the start, because switching later means relicensing everyone on that instance.

## Which app do agents use: Customer Service Hub or Copilot Service workspace?

New Enterprise customers use Copilot Service workspace. As of February 2025, Customer Service Hub is no longer available to new organizations with Enterprise licenses. Existing organizations and Professional customers can still use the Hub, but Microsoft recommends migrating.

The workspace is multisession, so an agent can keep several cases open in tabs. Because Microsoft recommends it to all existing customers, plan your form work for the workspace if you're starting new.

## How do you resolve, cancel or merge a case?

A case is either active, resolved or canceled. You resolve it with **Resolve case**, entering a resolution type and a resolution. You can't just set the status to Resolved by hand.

- **Open activities**: resolving warns you and cancels open activities when you confirm. Canceling a case is blocked until you close them.
- **Merge**: up to 10 cases at a time by default. The merged case becomes Canceled with status Merged, and its activities, emails and attachments move to the target case.
- **Parent and child cases**: the hierarchy is two levels only. Under **Customer support > Case Settings** in Copilot Service admin center you choose whether closing the parent closes all children, or whether the parent stays open until every child is closed. Microsoft recommends a small maximum number of child cases to avoid slow resolves and merges.

My tip: write the resolution as if a stranger reads it in six months. "Fixed" helps nobody. "Refunded duplicate payment, card provider confirmed" does.

## What are the limits of Dynamics 365 case management?

The practical limits from the sections above, in one table:

| Limit | What it means |
|---|---|
| Merge | Up to 10 cases at a time by default |
| Parent and child cases | Two levels only; a child can't have its own child |
| License mix | No Professional and Enterprise users on one instance |
| Professional plan | Unified routing and Copilot not listed |
| Record creation rules | Email rules need a queue; modern rules not supported on premises |
| Customer Service Hub | Not available to new Enterprise organizations since February 2025 |

## Related

- [Dynamics 365 Customer Service](https://www.m365.fm/entity/dynamics-365-customer-service/)
- [What Is Microsoft Power Pages? External Websites Explained](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/), for a customer self-service site on top of your cases

## Sources

- [Overview of case management (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/overview-cases)
- [Create cases (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/customer-service-hub-user-guide-create-a-case)
- [Resolve, cancel and reassign cases (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/customer-service-hub-user-guide-resolve-cancel-reassign-a-case)
- [Merge cases (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/customer-service-hub-user-guide-merge-cases)
- [Create and manage parent and child cases (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/customer-service-hub-user-guide-create-and-manage-parent-and-child-cases)
- [Define settings for parent and child cases (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-settings-parent-child-cases)
- [Automatically create or update records (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/automatically-create-update-records)
- [FAQ about unified routing (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/unified-routing-faqs)
- [Configure service-level agreements (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/define-service-level-agreements)
- [Overview of service-level agreements (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/overview-service-level-agreements)
- [Use Copilot to resolve cases faster (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/copilot-use-summary)
- [FAQ about Customer Service Hub removal (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/faq-csh-removal)
- [Move from Customer Service Enterprise to Professional (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/move-cs-enterprise-cs-professional)
- [Dynamics 365 Customer Service pricing (Microsoft)](https://microsoft.com/en-us/dynamics-365/products/customer-service/pricing)
