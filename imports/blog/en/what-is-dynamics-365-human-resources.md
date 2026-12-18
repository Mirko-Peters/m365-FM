---
title: "Dynamics 365 Human Resources: What It Is, Scope and Limits"
summary: "Dynamics 365 Human Resources is Microsoft's HR app on the finance and operations platform for employee records, leave, benefits, pay and self-service."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dynamics-365-human-resources, d365-finance-operations, dynamics-365, dataverse, dynamics-365-business-events]
video: YsZe2OXl06M
video_title: "What is Dynamics 365 Human Resources? | HR Data Simplified"
video_date: 2026-12-10
keypoints:
  - "Dynamics 365 Human Resources is Microsoft's HR app for employee records, organization structure, leave, benefits, compensation, learning and employee self-service."
  - "Human Resources now runs on the same infrastructure as the other finance and operations apps. The old standalone HR infrastructure had to be migrated by December 31, 2023."
  - "Since July 2022, Microsoft no longer supports new LCS projects or production environments on the standalone Human Resources infrastructure."
  - "A base Human Resources subscription includes a production environment and a standard acceptance test (sandbox) environment."
  - "In Human Resources, a job describes the work, a position is one instance of that job, and only one worker can fill a position at the same time."
  - "The Teams app for leave and absence needs version 10.0.39 or later and either a full Human Resources license or a Human Resources self service license."
  - "My rule of thumb: treat Human Resources as the system of record for people data, and keep payroll calculation in a dedicated payroll solution."
faq:
  - q: "Is Dynamics 365 Human Resources still a standalone product?"
    a: "It is still sold as Dynamics 365 Human Resources, but it no longer has its own infrastructure. It runs as a finance and operations environment, managed through Lifecycle Services and Power Platform admin center. Customers who already run Finance or Supply Chain Management can enable the HR features in Feature management instead of using a separate environment."
  - q: "Should I merge Human Resources into my existing Finance environment?"
    a: "Microsoft calls this customer merge and treats it as optional, customer-driven and without a fixed deadline. Benefits are one LCS project, one update cycle and easier data integration. The work is real, though: global address book, number sequences, custom fields, security, batch jobs and integrations all need to be reconciled, mostly with the Data Management Framework."
  - q: "Does Dynamics 365 Human Resources run payroll?"
    a: "Not as a full payroll engine for most countries. Human Resources keeps the compensation, benefits and employment data that payroll depends on. Microsoft retired tax updates for the US payroll feature in Dynamics 365 Finance after release 10.0.40 and points customers to third-party payroll solutions that integrate with Human Resources."
  - q: "Can Human Resources data be used in Power Apps or Power Automate?"
    a: "Yes. Microsoft documents a dual-write integration with Dataverse for jobs, positions, workers and related data, and Human Resources publishes business events such as hire actions, leave request completion and course completion. You consume those events with Power Automate or Azure messaging services, which need their own subscriptions."
---

Dynamics 365 Human Resources is Microsoft's HR application for employee records, organization structure, leave and absence, benefits, compensation, learning and self-service. Today it runs on the same infrastructure as the other finance and operations apps, such as Finance and Supply Chain Management. It replaces scattered HR spreadsheets and email approvals with one controlled people record and configurable workflows.

That infrastructure point matters, because many older guides still describe a separate HR environment that no longer exists.

## What is Dynamics 365 Human Resources used for?

Dynamics 365 Human Resources is used to keep one record per employee and run the HR processes that depend on it. Microsoft Learn names the key functions as compensation, benefits, leave and absence, compliance, payroll-related data, performance feedback, training and certification, and self-service programs.

The main areas in the product:

- **Personnel management:** workers, departments, jobs, positions and reporting lines
- **Leave and absence:** leave types, leave plans, accruals, a working time calendar and approval workflows
- **Benefits management:** benefit plans, eligibility rules and enrollment
- **Compensation management:** fixed plans for base pay and merit increases, variable plans for bonuses, awards and stock options
- **Employee development:** performance reviews, goals and skills
- **Learning:** courses, course registration and training records
- **Task management:** checklists for milestones such as onboarding
- **Employee self service:** time off, personal data, goals, skills and benefits enrollment

## How is Dynamics 365 Human Resources structured?

Human Resources separates the type of work from the seat a person fills. Microsoft defines the terms this way:

- A **department** is an operating unit that represents a functional area of the organization.
- A **job** is a collection of tasks and responsibilities.
- A **position** is an individual instance of a job, located in a department.

A worker can hold several positions, but only one worker can be assigned to a position at the same time. Positions inherit the skills, education and certificate requirements of their job. That is what makes questions like "who on my team holds this certificate?" answerable from data instead of memory.

## Does Dynamics 365 Human Resources still run as a standalone app?

No. Human Resources now runs on the finance and operations infrastructure. Microsoft's infrastructure merge moved the former standalone HR service onto the same platform as the other finance and operations apps.

The timeline, per Microsoft Learn:

- **July 2022:** Microsoft stopped supporting new LCS projects and new production environments on the standalone HR infrastructure.
- **December 31, 2023:** deadline for migrating standalone environments. Microsoft planned to turn off the standalone infrastructure by that date, and environments that weren't migrated are no longer available.

After migration, Human Resources has its own finance and operations environment, managed through Lifecycle Services (LCS). Customers who already run Finance or Supply Chain Management can instead enable the HR features in **Feature management** of their existing environment. Microsoft notes that HR-specific features there usually aren't enabled by default.

| Question | Separate HR environment | HR merged into existing Finance and Operations environment |
|---|---|---|
| LCS projects | Two projects to manage | One project |
| Updates and deployments | Two release cycles | One release cycle |
| Data sharing with Finance | Through integration | Same database |
| Effort to get there | Done by the infrastructure migration | Manual customer merge with DMF |
| Deadline | None | None, Microsoft calls it optional |
| Sandboxes after merge | Each project keeps its own | Only two sandboxes remain in the single project |

My recommendation: merge only when HR and finance processes truly share data, for example cost centers, positions in budgeting or expense management. If HR is run by a separate team with its own release rhythm, two environments are simpler to govern.

## What do employees and managers see in Dynamics 365 Human Resources?

Employees use the **Employee self service** workspace to manage their own data, time off, benefits, learning, goals and skills. Time off requests go through an approval workflow, and managers approve or reject them.

The **Teams app for leave and absence** brings the same leave process into Microsoft Teams. Employees can request, edit and cancel time off, see balances, upcoming leave and history. Managers can approve or reject requests in the app. Requirements per Microsoft Learn:

- Human Resources version 10.0.39 or later with the latest quality update
- A Dynamics 365 Human Resources license or a Human Resources self service license per user
- The app installed through Power Platform admin center, plus the Microsoft flow approvals app for notifications

One practical limit: the **Approve** action in Outlook and Teams stays active for a maximum of 28 days.

## How does Dynamics 365 Human Resources connect to other systems?

Human Resources connects through Dataverse, business events, data entities and Power Platform. It is built to be the people record that other tools read from, not to replace every HR tool.

- **Dataverse:** Microsoft documents a dual-write integration that lets jobs, positions, workers and other data flow between Human Resources and [Dataverse](https://www.m365.fm/entity/dataverse/), which opens the data to Power Apps and Power Automate.
- **Business events:** Human Resources raises events such as hire actions, position changes, leave request completion, course assignment and course completion. You consume them with Power Automate or Azure messaging services. See [business events in Dynamics 365](https://www.m365.fm/entity/dynamics-365-business-events/).
- **Data entities and the Excel add-in:** for bulk imports, migrations and integrations.
- **Payroll:** Human Resources holds compensation and benefits data, but payroll calculation usually lives elsewhere. Tax updates for the US payroll feature in Dynamics 365 Finance were retired after release 10.0.40, and Microsoft points to third-party payroll solutions.

## Who should use Dynamics 365 Human Resources?

Dynamics 365 Human Resources fits mid-sized and larger organizations that want HR data on the same platform as their Microsoft ERP. It is a strong fit when you already run [Dynamics 365 Finance](https://www.m365.fm/community/u/mirko-p/blog/what-is-dynamics-365-finance/) or Supply Chain Management, because positions, workers and cost data can share one platform.

It is a weaker fit if you need an all-in-one suite with recruiting, payroll and a learning platform from one vendor. Those areas usually stay in specialist tools and connect to the HR record.

## How do you get started with Dynamics 365 Human Resources?

Start with a trial, then plan environments and security before you configure HR processes.

1. **Try it:** Microsoft offers a free 30-day trial with demo data.
2. **Plan environments:** a base subscription includes a production environment and a standard acceptance test (sandbox) environment. You manage them through an LCS project, and you can't deploy production until you complete the go-live readiness process.
3. **Define the HR process first:** decide which data you keep, who may see it, which leave and benefit rules apply, and who approves what.
4. **Set up security:** role-based security in finance and operations controls access, and HR data needs tighter roles than most ERP data.

Check current license terms on Microsoft's pricing pages before you plan a budget.

## Sources

- [Dynamics 365 Human Resources documentation](https://learn.microsoft.com/en-us/dynamics365/human-resources/)
- [Introduction to Dynamics 365 Human Resources (training module)](https://learn.microsoft.com/en-us/training/modules/introduction-human-resources/1-introduction)
- [Dynamics 365 Human Resources infrastructure merge](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-infrastructure-merge)
- [Human Resources customer migration](https://learn.microsoft.com/en-us/dynamics365/human-resources/customer-migration)
- [Customer merge](https://learn.microsoft.com/en-us/dynamics365/human-resources/customer-merge)
- [Removed or deprecated features in Dynamics 365 Human Resources](https://learn.microsoft.com/en-au/dynamics365/human-resources/get-started/removed-deprecated-features-hr)
- [Provision Human Resources](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-admin-setup-provision-fo)
- [Organize your workforce using departments, jobs, and positions](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-personnel-departments-jobs-positions)
- [Leave and absence overview](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-leave-and-absence-overview)
- [Compensation management overview](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-compensation-overview)
- [Employee self service overview](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-employee-manager-self-service-overview)
- [Human Resources app in Teams](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-app)
- [Human Resources business events overview](https://learn.microsoft.com/en-us/dynamics365/human-resources/business-events-overview)
- [Configure Dataverse integration](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-admin-integration-common-data-service)
