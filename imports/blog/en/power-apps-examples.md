---
title: "Power Apps Examples: 8 Business Apps You Can Build"
summary: "Power Apps examples for real work: inspections, expenses, equipment loans, leave and onboarding, each with app type, data source and license requirement."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [power-apps, canvas-app, model-driven-app, dataverse, microsoft-lists, power-apps-premium]
video: N0Zo2z-eGFY
video_title: "Power Apps: Simply Explained"
video_date: 2026-12-05
keypoints:
  - "Power Apps is best suited to internal business apps such as inspections, service requests, expense claims, inventory and onboarding."
  - "Microsoft names field inspection, IT service requests and inventory as common canvas app uses, and case, HR and project management as model-driven uses."
  - "An app on SharePoint lists with only standard connectors can run on Microsoft 365 use rights; an app on Dataverse needs Power Apps licensing for every user."
  - "Microsoft's Expense Reimbursement template pairs a canvas app for employees with a model-driven app for administrators."
  - "The GitHub support repository for Microsoft's enterprise templates was archived on October 26, 2026 and is now read-only."
  - "New Dataverse for Teams environments can't be created since November 15, 2026, and existing ones that aren't upgraded are deleted starting October 30, 2027."
faq:
  - q: "Can Power Apps send approvals and notifications?"
    a: "Yes, usually together with Power Automate. Microsoft's Expense Reimbursement template works this way: a flow notifies requestors and approvers and processes the approver's response. The app captures and shows the data, and the flow moves the request along."
  - q: "Can a Power Apps app work offline?"
    a: "Yes, with conditions. Microsoft documents an offline-first feature for canvas apps based on Dataverse, which you turn on in the app and in the tables it uses. Without Dataverse, makers can code simple offline storage with SaveData and LoadData, but they have to handle conflicts themselves. For regular offline work, I'd plan for Dataverse and its license from the start."
  - q: "Can one app use several data sources?"
    a: "A canvas app can. Microsoft says canvas apps can work with a wide variety of Microsoft and third-party data sources in a single application. Model-driven apps work with Dataverse only. Every person who uses the app also needs permission on the data source behind it."
  - q: "Can Copilot build one of these apps for me?"
    a: "It can create a first version. You describe the requirement in natural language, and Copilot in Power Apps generates the app and its data model. Check the data source it chooses, because an app on Dataverse needs Power Apps licensing for every user."
  - q: "What is a good first Power Apps project?"
    a: "My recommendation is an equipment or device request app on a SharePoint list. Microsoft's own tutorial uses a device order list with employee name, device type, request date, reason, approval and status. It is small, easy to test and uses a standard connector."
---

Eight practical Power Apps examples are inspection checklists, expense claims, equipment loans, leave requests, IT tickets, employee onboarding, inventory lookups and case management. All are internal business apps. Small request apps can run on a SharePoint list with standard connectors. For related records, strict access rules or regular offline use, I recommend Dataverse, which requires Power Apps licensing. New to Power Apps? See [what Power Apps is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-apps-beginners-guide/).

## What are good Power Apps examples for business?

Most of these eight examples come from Microsoft's training material and templates. The app type and data source in each row are my recommendations.

| Example | App type | Start with this data source | License for users |
|---|---|---|---|
| Inspection checklist | Canvas | SharePoint list; Dataverse if offline | Standard; Premium if offline |
| Expense claims | Canvas for staff, model-driven for finance | Dataverse | Premium |
| Equipment loans | Canvas | SharePoint list | Standard |
| Leave requests | Canvas | SharePoint list | Standard |
| IT or facilities tickets | Canvas | SharePoint list | Standard |
| Employee onboarding | Model-driven | Dataverse | Premium |
| Inventory lookup | Canvas | Where stock data already lives | Depends on the connector |
| Case management | Model-driven | Dataverse | Premium |

"Standard" means the app uses only standard connectors, so Microsoft 365 use rights can cover it. "Premium" means each user needs a standalone Power Apps license, unless pay-as-you-go billing or a qualifying Dynamics 365 license covers the app.

For help with the app type, see [canvas vs model-driven apps](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/).

## What do these Power Apps examples look like in practice?

### 1. Inspection checklist app

An inspection app lets field staff record findings on a phone. Microsoft describes canvas apps that capture structured data, photos, signatures and GPS locations.

**Wrong choice when:** you only need a short questionnaire with no follow-up. A form is enough.

### 2. Expense claims app

An expense app collects claims and receipts, routes them for approval and shows the payment status. Microsoft's Expense Reimbursement template is a good model: employees submit through a canvas app, administrators work in a model-driven app, and a Power Automate flow handles notifications and approver responses.

**Wrong choice when:** your finance system already includes expense management.

### 3. Equipment loan app

An equipment loan app records who has which item and when it is due back. Start with one list for items and one for loans, and block a second loan while the first is still open.

**Wrong choice when:** you need depreciation, maintenance plans or purchasing.

### 4. Leave request app

A leave request app captures dates, type and approval. In my view, balances, accruals and country rules are much harder, and Dynamics 365 Human Resources already offers accruals and employee self-service.

**Wrong choice when:** the app would become the official record of leave balances.

### 5. IT or facilities ticket app

A ticket app lets colleagues report a problem and follow its status. Microsoft names IT service requests as a common canvas app use. I'd start with one SharePoint list holding the category, description, assigned person and status.

**Wrong choice when:** you already run a help desk system.

### 6. Employee onboarding app

An onboarding app tracks tasks for each new hire across HR, IT and the manager. Microsoft lists onboarding workflows among the typical uses of model-driven apps. In a Microsoft case study, Epiq copies new-hire details from its HR system into Dataverse, and its IT team monitors setups in Power Apps.

**Wrong choice when:** you onboard a handful of people a year. Use a shared checklist.

### 7. Inventory lookup app

An inventory app lets staff check stock without opening the source system. Microsoft names inventory as a common canvas app use. Connect it to where stock data already lives: a SharePoint list keeps it on standard connectors, while SQL Server requires a premium one.

**Wrong choice when:** your ERP system already gives the same people a usable stock search.

### 8. Case management app

A case management app keeps each case, its related records and its status together. Microsoft lists case management among the typical uses of model-driven apps. I recommend Dataverse because cases usually need related tables and strict access rules.

**Wrong choice when:** a case is just one row with a status. A SharePoint list will do.

## Do you need a Premium license for these apps?

It mostly depends on the data source. An app needs Power Apps licensing beyond Microsoft 365 as soon as it uses Dataverse, a premium connector, a custom connector or an on-premises data gateway. Premium components have the same effect.

- **Standard connectors:** SharePoint, Excel Online (Business), OneDrive for Business, Microsoft Teams and Planner.
- **Premium connectors:** SQL Server, Azure SQL and Dynamics 365.
- **Dataverse:** every user of the app must be covered, usually by Power Apps Premium.

[Dataverse vs SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) covers the trade-offs, and [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) explains the plan.

## Are there official Power Apps templates and samples?

Yes, Microsoft offers enterprise templates and sample apps for Teams, but check their status first.

| Source | What it offers | Status in December 2026 |
|---|---|---|
| Enterprise templates for Power Platform | Expense Reimbursement, Hardware Request and Management, Onboarding Buddy, Checklist and others | Needs premium licensing, published as is; GitHub support repository archived on October 26, 2026 |
| Sample apps for Teams | Inspection, Issue reporting, Employee ideas and others | Provided as is; no new Dataverse for Teams environments since November 15, 2026 (regional rollout) |

I'd use these templates as a reference for tables, roles and screens, then build your own version from your data.

## When is Power Apps the wrong choice?

I'd avoid Power Apps when the users are the general public, a product you own already covers the process, or nobody will maintain the app.

- **Public or customer-facing site:** use Power Pages, Microsoft's platform for external-facing business websites.
- **An automatic step with no screen:** a [Power Automate](https://www.m365.fm/entity/power-automate/) flow is enough.
- **Large data sets with formulas that can't be delegated:** in that case, Power Apps processes only the first 500 records, or up to 10,000 if you raise the limit. A search in a long inventory list can miss rows without looking wrong.

## How do you choose your first Power Apps project?

Pick a process that happens every week, has one owner and fits on three screens or fewer. Then ask four questions:

1. **Who uses it?** Colleagues: continue. The public: stop here.
2. **How many tables?** One or two flat lists fit SharePoint. Several related tables point to Dataverse.
3. **May everyone see every record?** If not, plan the permissions first.
4. **Does it need to work offline?** If yes, plan for Dataverse.

Starting from a spreadsheet? See [replacing Excel with Power Apps and Dataverse](https://www.m365.fm/community/u/mirko-p/blog/replace-excel-with-power-apps-and-dataverse/).

## Sources

- [Use cases for canvas apps (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/identify-basic-microsoft-power-apps-capabilities/3-describe-use-cases-canvas-apps)
- [Use cases for model-driven apps (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/identify-basic-microsoft-power-apps-capabilities/4-describe-use-cases-model-driven-apps)
- [Power Platform licensing FAQs (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
- [List of standard connectors (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/connector-reference/connector-reference-standard-connectors)
- [Enterprise templates for Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/solution-templates/overview)
- [Expense Reimbursement template (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/enterprise-templates/hr/expense-reimbursement/overview)
- [Templates for Power Platform repository, archived (GitHub)](https://github.com/microsoft/Templates-for-Power-Platform)
- [Sample app templates in Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/teams/use-sample-apps)
- [Customize sample app templates, with Dataverse for Teams deprecation notice (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/teams/customize-sample-apps)
- [Important changes coming in Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/important-changes-coming)
- [Create a canvas app from a SharePoint list (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/canvas-apps/app-from-sharepoint)
- [Epiq employee onboarding case study (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/guidance/case-studies/streamline-employee-onboarding)
- [Leave and absence overview, Dynamics 365 Human Resources (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/human-resources/hr-leave-and-absence-overview)
- [Delegation in canvas apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Mobile offline for canvas apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/mobile/canvas-mobile-offline-overview)
- [SaveData and LoadData functions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-savedata-loaddata)
- [What are model-driven apps? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Share a canvas app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app)
- [What is Power Pages? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-pages/introduction)
- [Power Apps maker overview: Copilot and plans (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/)
