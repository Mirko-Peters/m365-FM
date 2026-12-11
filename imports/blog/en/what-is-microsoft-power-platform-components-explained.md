---
title: "What Is Microsoft Power Platform? Components Explained"
summary: "Microsoft Power Platform is Microsoft's low-code suite: Power Apps, Power Automate, Power BI, Copilot Studio and Power Pages, sharing Dataverse and connectors."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [power-platform, power-apps, power-automate, power-bi, copilot-studio, dataverse]
video: 17tFgAmcpbk
video_title: "Power BI, Apps & Automate: Master the Power Platform Today"
video_date: 2026-10-20
keypoints:
  - "Microsoft Power Platform covers agents with Copilot Studio, apps with Power Apps, automation with Power Automate, analytics with Power BI and websites with Power Pages."
  - "Dataverse, connectors, AI Builder and the low-code Power Fx language are shared capabilities that the products build on."
  - "Canvas apps give the maker full layout control and connect to many data sources. Model-driven apps require a data model in Dataverse."
  - "Power Automate has three cloud flow types: automated (started by an event), instant (started by a button) and scheduled (started at a set time)."
  - "The Power Apps Developer Plan is free for development and testing only. Production use requires a paid plan."
  - "Since November 15, 2026, signing up for the Developer Plan no longer creates a developer environment, and each user can create only one managed developer environment."
faq:
  - q: "Is Power BI part of Power Platform or part of Microsoft Fabric?"
    a: "Both. Microsoft Learn lists Power BI as the analytics product of Power Platform and also calls it a core component of Microsoft Fabric. Your Power BI content and workspaces stay the same in Fabric, so no migration is needed."
  - q: "Do I need Dataverse to use Power Platform?"
    a: "Not for every scenario. Canvas apps and cloud flows can work with SharePoint, SQL Server and many other sources through connectors. Model-driven apps can't be built without a data model in Dataverse, and Dataverse is where role-based security and business rules apply regardless of the app."
  - q: "Can I use the free Developer Plan for a small production app?"
    a: "No. Microsoft states that a paid plan is required to deploy or run solutions for production use, and running production apps or exceeding the capacity limits counts as abuse of the plan. The Developer Plan also doesn't include RPA or AI Builder use rights."
  - q: "Is Power Pages a type of Power Apps app?"
    a: "It is a separate product. Microsoft lists Power Pages next to Power Apps as its own Power Platform product for websites and describes it as a low-code SaaS platform for creating, hosting and administering external-facing business websites. Power Apps builds canvas and model-driven apps."
---

Microsoft Power Platform is Microsoft's low-code product family for building agents, apps, automations, reports and websites without a full development project. It consists of Copilot Studio, Power Apps, Power Automate, Power BI and Power Pages, which share Dataverse as a data platform, connectors to other systems and the Power Fx formula language.

The point of the platform is that the pieces are not five separate tools. An app writes to a table, a flow reacts to the new row, a report reads the same table and an agent can start the next step. This guide explains each component, how they connect, and which one to learn first.

## What is Microsoft Power Platform made of?

Microsoft Power Platform is made of five products and a set of shared capabilities. Microsoft Learn describes it as building agents and workflows with Copilot Studio, apps with Power Apps, automations with Power Automate, analytics with Power BI and websites with Power Pages.

| Component | What it does | Typical first use |
|---|---|---|
| Power Apps | Builds custom business apps (canvas and model-driven) | Replace a paper or Excel form |
| Power Automate | Runs workflows between apps and services | Approvals, notifications, file moves |
| Power BI | Turns data into reports and dashboards | A self-updating status or sales report |
| Copilot Studio | Builds AI agents and workflows | An HR or IT question-and-answer agent |
| Power Pages | Builds external-facing business websites | A partner or customer portal |
| Dataverse (shared) | Stores data in tables with security and business rules | One source of truth for all of the above |
| Connectors (shared) | Link to SaaS and on-premises systems | Outlook, SharePoint, Salesforce, SQL Server |

The shared layer also includes AI Builder and [Power Fx](https://www.m365.fm/entity/power-fx/), the low-code formula language Power Apps uses. More on that in [What is Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/).

## What does Power Apps do?

Power Apps builds custom business apps that connect to Dataverse or to many online and on-premises sources such as SharePoint, SQL Server and Dynamics 365. Microsoft defines it as a suite of apps, services, connectors and a data platform for rapid app development.

There are two app types, and the choice matters early:

- **Canvas apps:** the maker has total control over the layout and sets control properties with Power Fx. They can use Dataverse plus many other sources through connectors. Good for a phone app that field staff use to complete an inspection checklist and attach a photo.
- **Model-driven apps:** much of the layout comes from the components you add, and the apps are automatically responsive. They require a data model in Dataverse. Good for case management or any process with many related tables.

My rule of thumb: start with canvas when the screen design matters and the data lives in SharePoint or SQL. Pick model-driven when the data structure is the hard part.

## How does Power Automate fit in?

Power Automate automates repetitive tasks by running workflows between apps and services. Cloud flows are triggered by an event or a time and then perform actions across services.

Microsoft documents three cloud flow types:

1. **Automated cloud flow:** started by an event, such as an email from a specific person.
2. **Instant cloud flow:** started by selecting a button.
3. **Scheduled cloud flow:** started at a set time, such as a daily upload to SharePoint.

A classic pattern is an expense approval. A new row is created, the flow checks the amount and sends an approval to the manager in Teams. When the manager approves, the flow updates the status and notifies the employee. For the Teams side of this, see the [Power Automate and Teams Workflows beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/power-automate-and-teams-workflows-beginners-guide/).

## Where do Power BI and Copilot Studio come in?

Power BI shows what is happening in the data, and Copilot Studio lets people ask and act in conversation. Together they cover the "see" and "talk" parts of a solution.

Power BI is Microsoft's business analytics platform. It has two main components: Power BI Desktop for data modeling and report creation, and the Power BI service for sharing and collaboration, plus a mobile app. Power BI is also a core component of [Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/), and existing workspaces stay the same there. Reports can be shown inside Teams, which [Power BI in Teams](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-in-teams-embed-reports-and-chat/) explains.

Copilot Studio is a graphical, low-code studio for building and managing AI agents and workflows. Agents connect to your organization's data and can be published to Microsoft Teams, Microsoft Copilot, websites and mobile apps. Agent flows can run on their own or be attached to an agent as a tool, so a chat question like "book Friday off" can turn into an actual request. If you are unsure whether you need the full studio, see [Copilot Agent Builder vs Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/).

## What is Power Pages used for?

Power Pages is the Power Platform product for external-facing business websites. Microsoft describes it as a secure, low-code SaaS platform for creating, hosting and administering those sites. The sites can use the same business data in Dataverse that your apps, flows and reports use.

Use it when people outside your organization, such as partners or customers, need a portal to your business data. The full picture is in [What is Microsoft Power Pages](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/).

## What is Dataverse and why does it matter?

Dataverse is the data platform underneath Power Platform. It stores data in tables made of rows and columns, and Dynamics 365 apps such as Sales and Customer Service use it too.

Three things make it more than a shared spreadsheet:

- **Security in the data layer:** role-based, row-based and column-based security, combined with business units, control who sees what, regardless of the app.
- **Business rules:** rules validate data across columns and tables and show warnings or errors in every app that writes the data.
- **Standard tables:** Dataverse ships with standard tables for common business concepts, and you add custom tables next to them.

My recommendation: if a solution will hold data for more than one team or one app, plan it in Dataverse from the start. Moving from SharePoint lists later usually means rebuilding the data model and reconnecting the apps and flows. Details are in [What is Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Which Power Platform tool should you learn first?

Learn the tool that fixes your most painful process, not all five at once.

| Your main problem | Start with |
|---|---|
| Nobody knows the current numbers | Power BI |
| Repetitive copy-paste and approval emails | Power Automate |
| Paper forms or Excel sheets passed around | Power Apps (canvas) |
| The same questions asked again and again | Copilot Studio |
| External partners or customers need a portal | Power Pages |

Pick one process and run it for a few weeks before adding the next tool. For a structured path, the [PL-900 exam](https://www.m365.fm/entity/pl-900/) covers Power Platform fundamentals. Its July 2026 outline includes a Copilot Studio agents area.

## How can you try Power Platform for free?

The Power Apps Developer Plan gives you a free environment to build and test with Power Apps, Power Automate and Dataverse. It requires a work or school account backed by Microsoft Entra ID, and it is for development and testing only. A paid plan is required for production use.

The Developer Plan changed in late 2026. Since November 15, 2026, signing up for the Developer Plan no longer creates a developer environment, new unmanaged developer environments can't be created, and each user can create only one managed developer environment. Unmanaged developer environments, including the one created at sign-up, are suspended starting December 15, 2026 and deleted starting January 15, 2027. Existing managed developer environments aren't affected. Export your solutions in time and move your work to a managed developer environment.

## Sources

- [Microsoft Power Platform documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/)
- [What is Power Apps? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/powerapps-overview)
- [Overview of building a model-driven app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview)
- [Get started with Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/getting-started)
- [Overview of cloud flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/overview-cloud)
- [What is Power BI? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview)
- [What is Copilot Studio? (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [What is Power Pages (Microsoft Learn)](https://learn.microsoft.com/en-us/power-pages/introduction)
- [What is Microsoft Dataverse? (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro)
- [Connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/overview)
- [Power Apps Developer Plan (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/developer/plan)
- [Study guide for Exam PL-900 (Microsoft Learn)](https://learn.microsoft.com/credentials/certifications/resources/study-guides/pl-900)
