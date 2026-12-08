---
title: "Dynamics 365 Project Operations: What It Is and When You Need It"
summary: "Dynamics 365 Project Operations connects project sales, resourcing, delivery and finance in one app. What it does, its deployment types, and when it fits."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-project-operations, dynamics-365-sales, d365-finance-operations, microsoft-planner, project-for-the-web]
video: 6ke8_qHCgoY
video_title: "Dynamics 365 Project Operations   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Dynamics 365 Project Operations connects sales, resourcing, project management and finance teams in a single application."
  - "In Project Operations, a won quote becomes a project contract, which holds the contracted value for each contract line."
  - "Project contract lines use one of two billing methods: Fixed Price or Time and Material."
  - "Microsoft offers three deployment types: Project Operations Core, Integrated with ERP, and Project Operations for manufacturing."
  - "Core is a Dataverse-only deployment that stops at proforma invoicing; revenue recognition needs the ERP-integrated or manufacturing type."
  - "Microsoft states there is no out-of-box data migration between Project Operations deployment types."
  - "The Time Entry Agent and the Approvals Agent are production-ready previews in Project Operations Core and Integrated with ERP."
faq:
  - q: "Can I switch from Project Operations Core to Integrated with ERP later?"
    a: "Plan for that decision up front. Microsoft's deployment type guidance states there is no out-of-box data migration between deployment types. Run the Microsoft deployment questionnaire before go-live and pick the type that matches how you will invoice and account for projects in two or three years."
  - q: "Does Project Operations replace Dynamics 365 Finance?"
    a: "No. The ERP-integrated and manufacturing deployment types extend Dynamics 365 Finance and Supply Chain Management rather than replace them. Project Operations holds the project sales, delivery and resourcing side, while Finance covers broader accounting, tax and general ledger work."
  - q: "How do I revise a project quote after the customer asks for changes?"
    a: "Project Operations can't track revisions to a quote. Microsoft's documented approach is to mark the existing quote Closed as Lost and create a new one. You can group several quotes for the same deal under a single opportunity record."
  - q: "Can Copilot write project status reports in Project Operations?"
    a: "Yes. Copilot for project management can generate task plans, risk assessments and status reports. Risk assessments and status reports need logged actuals such as time, expense or materials. Depending on your environment's region, an admin may have to allow data movement across regions in the Power Platform admin center."
  - q: "What does a not-to-exceed limit do on a contract line?"
    a: "A not-to-exceed limit caps spending on a Time and Material contract line. When a time and material actual references that line, the system checks the amount against the limit after already spent and committed amounts. Fixed Price lines don't offer this field."
---

Dynamics 365 Project Operations is Microsoft's business application for companies that sell project work, such as consulting, IT services or agencies. It connects the quote, the contract, the project plan, staffing, time and expenses, and invoicing in one shared record. You need it when customer projects carry contracts, billable hours and costs, not just tasks.

If your projects are internal and nobody gets an invoice at the end, a task tool is enough. The moment a salesperson promises a team, a project manager plans hours against that promise and finance bills for them, the handovers between those three groups become the expensive part. That gap is what Project Operations closes.

## What is Dynamics 365 Project Operations?

Microsoft describes it as an application that "connects sales, resourcing, project management, and finance teams in a single application to help you win more deals, accelerate project delivery, and maximize profitability."

In practice, each team keeps its own screens but works on the same project data:

- **Sales** builds quotes with estimates and pricing, and closes them as won.
- **Resource managers** match people with the right skills and availability to project roles.
- **Project managers** plan the work with built-in Microsoft Project capabilities, including a work breakdown structure (WBS).
- **Team members** submit time and expenses, with Microsoft Teams integration.
- **Finance** handles project costing, budgeting, invoicing and, depending on the deployment type, revenue recognition.

A **work breakdown structure** is the split of a large deliverable into tasks someone can own, schedule and finish. A **milestone** is a checkpoint, such as design approval, that can also trigger billing.

## How does a project move from quote to invoice?

A quote that is closed as won becomes a project contract, and invoices reference that contract. The rest of the flow builds on approved time, expenses and materials.

Microsoft Learn describes a typical sales process in stages. **Qualify** can be backed by an opportunity, **Estimate** and **Internal Review** by a quote, and **Contract**, **Delivery** and **Close** by a project contract. Each piece of quoted work is a quote line, and on the contract it becomes a contract line.

Every contract line has a billing method:

| Billing method | What the customer pays | What the system records | Typical risk |
|---|---|---|---|
| Time and Material | Hours, expenses and materials actually used, under agreed rates | Cost actuals and unbilled sales actuals | Customer budget overruns; a not-to-exceed limit can cap the line |
| Fixed Price | The agreed contracted amount | Only cost actuals | Your margin shrinks if effort exceeds the estimate |

For Fixed Price lines, the invoice schedule type is either **Completed Milestones** (the default), which bills a milestone once it's fully complete, or **Progress-based**, which bills by progress percentage and must be enabled in the parameters. Invoicing starts with a proforma invoice, a draft the project manager reviews and edits. In Core, invoicing ends there.

My rule of thumb: decide the billing method per contract line, not per customer. A discovery phase on Time and Material followed by a Fixed Price build is a common and healthy mix.

## Which Dynamics 365 Project Operations deployment type do you need?

Microsoft offers three deployment types, and the choice decides where people work and how far invoicing goes. There is no out-of-box data migration between them, so this is the most important decision in the project.

| Capability | Core | Integrated with ERP | For manufacturing |
|---|---|---|---|
| Where it runs | Dataverse only | Extends Dynamics 365 Finance and Supply Chain Management | Extends Dynamics 365 Finance and Supply Chain Management |
| Project sales | Extends Dynamics 365 Sales | Extends Dynamics 365 Sales | Sales and marketing module in finance and operations apps |
| Planning | Microsoft Project for the Web | Microsoft Project for the Web | Work breakdown structures |
| Expenses | Basic expense | Basic and full expense with receipt OCR | Full expense with receipt OCR |
| Invoicing | Proforma only | Proforma and customer-facing | Full invoicing |
| Revenue recognition | Not included | Included | Included |
| Stocked materials, production orders | No | No | Yes |

In short: Core stops at a proforma invoice, while Integrated with ERP and the manufacturing type add customer-facing invoicing and revenue recognition.

Learn's deployment-type guidance still names the planning component "Microsoft Project for the Web", not Planner. Inside Project Operations you build the plan on the **Schedule** tab of the project, and the manufacturing type plans with work breakdown structures instead.

**Core** fits service firms that run accounting in another system and only need Project Operations up to a reviewed proforma invoice. **Integrated with ERP** fits companies that want IFRS-compliant project accounting, a full tax and exchange rate engine, and customer-facing invoices inside Dynamics 365. **For manufacturing** fits projects that consume inventory or production orders.

My recommendation: choose by how you invoice and recognize revenue, not by the longest feature list. If finance already runs Dynamics 365 Finance, Integrated with ERP usually saves a second accounting integration.

## Project Operations vs. Planner: when is Planner enough?

Planner basic or premium plans are enough when projects are internal or billing happens elsewhere without a link to planned effort. Project Operations is worth it when quotes, staffing, time and invoices must stay consistent.

| Situation | Better fit |
|---|---|
| Internal team tasks, no customer billing | Planner basic plans |
| Internal projects with dependencies and resource views | [Planner premium plans](https://www.m365.fm/community/u/mirko-p/blog/planner-premium-plans-dependencies-resources-limits/) |
| Customer projects with quotes, contracts and billable time | Project Operations Core |
| Customer projects plus project accounting and revenue recognition | Project Operations Integrated with ERP |

If you mainly want to cut manual steps in Planner, [automating project management tasks in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/automate-project-management-tasks-in-microsoft-365/) is the lighter path.

## What do Copilot and agents add to Project Operations?

Copilot drafts plans and reports, and agents handle routine time and approval work. Both leave the decision with a person.

Copilot for project management offers task plan generation, risk assessments, project status reports and a chat-style assistant. Risk assessments and status reports need logged actuals such as time, expense or materials.

Two agents apply to Core and Integrated with ERP, both as **production-ready previews** under supplemental terms of use:

- The **Time Entry Agent** creates time entries and sends missing-time alerts through Power Automate flows. It needs Project Operations version 4.140.0.239 or later.
- The **Approvals Agent** uses a Copilot Studio agent to check time, expense and material entries against policy documents you upload, then marks them **Ready for approval** or **Needs review**. Microsoft advises testing it thoroughly before using **Classify and auto approve** mode.

My recommendation: start the Approvals Agent in Classify mode for one project and compare its labels with your approvers' decisions for a few weeks before allowing auto approval.

## What are common Project Operations implementation pitfalls?

Most failed rollouts come from skipped design work, not from missing features:

1. **Picking the deployment type late.** It decides invoicing and accounting scope and can't be migrated out of the box.
2. **Expecting quote revisions.** Project Operations can't track quote revisions; you close the old quote as lost and create a new one.
3. **Testing with demo plans only.** Test large schedules and your real billing rules with real project data.
4. **Late time entry.** Time that isn't submitted and approved doesn't reach invoicing or project actuals, so budget overruns show up late.

Learn more on the [Dynamics 365 Project Operations entity page](https://www.m365.fm/entity/dynamics-365-project-operations/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/project-operations/welcome-to-project-operations
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/determine-deployment-type
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/lite-deployment
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/project-operations-integrated-deployment-overview
- https://learn.microsoft.com/en-us/dynamics365/project-operations/prod-pma/project-operations-prod-order-deployment-overview
- https://learn.microsoft.com/en-us/dynamics365/project-operations/sales/sales-overview
- https://learn.microsoft.com/en-us/dynamics365/project-operations/pro/sales/manage-contract-values-project-based-sales
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/create-wbs
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/copilot-features
- https://learn.microsoft.com/en-us/dynamics365/project-operations/time/enable-time-entry-agent
- https://learn.microsoft.com/en-us/dynamics365/project-operations/approvals/approvals-agent-intro
