---
title: "Enable Copilot in Dynamics 365 Finance: Requirements and Steps"
summary: "Enable Copilot in Dynamics 365 Finance with version 10.0.38 or later, Power Platform integration, the Copilot app in Dataverse and the right security role."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [d365-finance-operations, dynamics-365-copilot, credit-and-collections, account-reconciliation-agent, dataverse, power-platform-admin-center]
video: 8vP--TQTOgE
video_title: "Copilot for Dynamics 365 Finance and Operations   Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Copilot capabilities in Dynamics 365 Finance require Finance version 10.0.38 or later and a connected Dataverse environment."
  - "Power Platform Integration must be enabled in Lifecycle Services; dual-write is not required for the Finance Copilot features."
  - "The Copilot in Microsoft Dynamics 365 Finance app must be installed in Dataverse, and users need the Finance and Operations AI security role."
  - "If cross-region data movement is required but not allowed, the Copilot app deployment fails or the summaries return no answers."
  - "The collections coordinator summary shows a customer's overdue invoices, payment history and remaining credit and can draft a reminder email."
  - "Copilot in Outlook and Excel for finance is Finance Agent (formerly Microsoft Copilot for Finance), a separate product with its own licensing."
faq:
  - q: "Can I use Copilot in a Dynamics 365 Finance developer environment?"
    a: "Not if it was deployed through Lifecycle Services. Microsoft states that Copilot and AI agents aren't supported in developer environments deployed through Lifecycle Services. Test Copilot in a sandbox that is connected to Dataverse instead."
  - q: "Do I have to enable dual-write for Copilot in Dynamics 365 Finance?"
    a: "No. Microsoft says you don't have to enable dual-write for the Finance Copilot features. Power Platform Integration in Lifecycle Services and the link to a Dataverse environment are enough. Dual-write only matters if you use it for other scenarios."
  - q: "Why does the Summary by Copilot field stay empty?"
    a: "Check three things in this order: the Copilot in Microsoft Dynamics 365 Finance app is installed in the linked Dataverse environment, the user has the Finance and Operations AI security role, and Move data across regions is selected if your region needs it. Also confirm that the Publish bots with AI features tenant setting in the Power Platform admin center isn't disabled."
  - q: "Does Copilot work in languages other than English in Finance?"
    a: "It can, but Microsoft warns that the feature might not work as intended in languages that aren't validated. Check the Microsoft product availability report for the current language and region list before a rollout outside English."
  - q: "Can Copilot post journals or send reminder emails on its own?"
    a: "No. The reminder email opens as a draft in your email service, and Microsoft says it is your responsibility to review it before you send it. The Account Reconciliation Agent suggests actions that a user accepts, changes or undoes, and it doesn't run until you confirm its settings."
---

To enable Copilot in Dynamics 365 Finance, run Finance version 10.0.38 or later, turn on Power Platform Integration in Lifecycle Services, and confirm that the Copilot in Microsoft Dynamics 365 Finance app is installed in the linked Dataverse environment. Then assign the Finance and Operations AI security role and allow cross-region data movement if your region needs it.

This guide covers the setup checklist, the admin steps, a quick test, and the Finance features Microsoft documents today.

## What are the requirements for Copilot in Dynamics 365 Finance?

Copilot in Dynamics 365 Finance requires version 10.0.38 or later, a linked Dataverse environment with the Copilot app installed, and the right security role. Some features need a newer version.

| Requirement | Where you set it | What happens if it is missing |
|---|---|---|
| Finance 10.0.38 or later | Lifecycle Services update | No Copilot capabilities in Finance |
| Power Platform Integration | Lifecycle Services | No Dataverse link, no Copilot |
| Copilot in Microsoft Dynamics 365 Finance app | Power Platform admin center > Dynamics 365 apps | No summaries in Finance |
| Finance and Operations AI security role | Dataverse environment > Access > Users or Teams | Users don't get the functionality |
| Move data across regions | Power Platform admin center (only if required) | App deployment fails or summaries return no answers |
| Publish bots with AI features (tenant setting) | Power Platform admin center > Settings | Copilot features in finance and operations apps can't be used |

Microsoft notes that dual-write is not needed for these features. When Power Platform Integration is enabled, the required Copilot features usually deploy automatically. If you are new to the platform layer underneath, read [What is Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) first.

## How to enable Copilot in Dynamics 365 Finance step by step

Enable Copilot in four steps: link Dataverse, check the Copilot app, allow cross-region calls if needed, and assign the security role.

1. **Link Finance to Dataverse.** Confirm that Power Platform Integration is enabled in Lifecycle Services. Usually this link is automatic, but in some tenants an admin must enable it.
2. **Check the Copilot app.** In the Power Platform admin center, open the environment, go to **Resources** > **Dynamics 365 apps** and look for **Copilot in Dynamics 365 Finance**. If it isn't installed, select **Install app**. For generative help and the Copilot sidecar, the **Copilot for finance and operations apps** app is the one to check.
3. **Allow cross-region data movement.** If the **Move data across regions** checkbox is available but not selected, review the terms and select it. If the required AI services already exist in your Dataverse region, you can skip this.
4. **Assign the role.** In the environment's **Access** field, select **Users** or **Teams** and assign **Finance and Operations AI**.

Generally available Copilot features are on by default.

My rule of thumb: assign the role to Dataverse teams, not to single users. That matches how finance teams are organized and keeps access reviews short.

## How do you check that Copilot works in Finance?

Test with a user who has the Finance and Operations AI role. Go to **Credit and collections** > **Workspaces** > **Collections coordinator** and select a customer with overdue invoices. The details page should show the **Summary by Copilot** field. On version 10.0.39 or later with the required updates, also check the **Summary** FastTab on **All customers** and the **Summary by Copilot** field on **Workflow history**.

If the summary stays empty, recheck the app installation, the security role, cross-region data movement and the Publish bots with AI features tenant setting, in that order. If you turned a feature on yourself in **Feature management**, redeploy the Copilot app.

## What does Copilot do in Dynamics 365 Finance?

Copilot in Dynamics 365 Finance summarizes records and drafts text inside the Finance app. Microsoft documents three summaries plus agents in production ready preview.

- **Collections coordinator summary:** an AI-generated summary of a customer's overdue invoices, payment history and remaining credit in the **Collections coordinator** workspace. It covers the past year of payment history, the outstanding debt and invoices of the last six months. **Create reminder email** opens a draft in your default email service.
- **Customer page summary:** a summary of customer status and selected insights on the **Summary** FastTab of the **All customers** page. It requires the latest hotfix for version 10.0.39.
- **Workflow history summary:** a **Summary by Copilot** field on the **Workflow history** page that sums up submitter, status, approvals, due dates and comments. It requires the latest PQU on version 10.0.39 or 10.0.40.
- **Account Reconciliation Agent (production ready preview):** evaluates exceptions in the **Account reconciliation** workspace, such as voucher amount mismatches, and recommends actions you accept or change.

For the collections process behind the summary, see [Dynamics 365 accounts receivable: from invoice to collections](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-accounts-receivable-invoice-to-collections/).

### What about Copilot in Outlook and Excel for finance teams?

Copilot in Outlook and Excel for finance teams is a separate product, now documented as Finance Agent (formerly Microsoft Copilot for Finance). Microsoft's October 2025 announcement names a Microsoft 365 Copilot license as the starting point; the deployment guide points to the Microsoft Product Terms for production use. In Outlook it supports the collections process with ERP data from Dynamics 365 Finance, SAP and other ERPs. In Excel it runs financial reconciliation. Its content is currently provided only in US English.

My recommendation: keep the two in separate business cases. The Outlook and Excel experience is its own licensing decision.

## What data can Copilot see in Dynamics 365 Finance?

Copilot works with Finance data, and the calculations behind the collections summary are done in Finance. Chat with finance and operations data, which is in preview, answers from the structured data the user has access to.

Two consequences follow: a user without the right menu items doesn't get the customer page summary, and a summary is only as good as the open transactions, statuses and dispute flags in the system.

## What are the limits of Copilot in Dynamics 365 Finance?

Copilot in Dynamics 365 Finance drafts and suggests; a person decides. Microsoft states that the reminder email "is a suggestion" and that reviewing it before sending is your responsibility.

Other limits to plan for:

- **Languages and regions:** some features are limited to specific data regions and languages.
- **Developer environments:** Copilot and AI agents aren't supported in developer environments deployed through Lifecycle Services.
- **Preview status:** agents and chat with finance and operations data are labeled preview; plan pilots, not production dependencies.
- **Demo vs documentation:** scenarios such as AI cash flow what-if questions or automatic journal suggestions don't appear in Microsoft's current Finance Copilot feature list, so verify them before you promise them to the business.

My recommendation: start with the collections coordinator summary for one collections team. Its output is easy to check against the customer record and shows quickly whether your data is clean enough. More context on the product family is on the [Dynamics 365 Finance and Operations entity page](https://www.m365.fm/entity/d365-finance-operations/).

## Sources

- [Enable Copilot in Dynamics 365 Finance](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/enable-copilot-in-finance)
- [Enable Copilot capabilities in finance and operations apps](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/enable-copilot)
- [Copilot for finance and operations apps overview](https://learn.microsoft.com/en-au/dynamics365/fin-ops-core/fin-ops/copilot/copilot-for-finance-operations)
- [Collections coordinator summary](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionscoordinatorsummary)
- [Customer page summary](https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customerpagesummary)
- [Workflow history summary](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/organization-administration/workflow-history-summary)
- [Account Reconciliation Agent](https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/acct-rec-agent)
- [Chat with finance and operations data (preview)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/chat-with-fno-data)
- [Welcome to Finance Agent](https://learn.microsoft.com/copilot/finance/welcome)
- [Deployment guide for Finance Agent](https://learn.microsoft.com/en-us/copilot/finance/get-started/deployment-guide)
- [Empowering finance with an AI assistant in Microsoft 365 Copilot](https://microsoft.com/en-us/dynamics-365/blog/it-professional/2025/10/20/empowering-finance-with-an-ai-assistant-in-microsoft-365-copilot)
