---
title: "What Is Power Apps? A Beginner's Guide to Microsoft Power Apps"
summary: "What is Power Apps? Microsoft's low-code platform for custom business apps: app types, data sources, licenses, limits and when it is the right tool."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [power-apps, power-platform, canvas-app, model-driven-app, dataverse, copilot-in-power-apps]
video: zSAhUDxEuBs
video_title: "What is Microsoft PowerApps? The Complete Beginner's Guide"
video_date: 2026-10-20
keypoints:
  - "Power Apps is Microsoft's suite of apps, services, connectors and a data platform for building custom business apps with little or no code."
  - "Power Apps offers canvas apps, model-driven apps and code apps; canvas and model-driven apps are the two low-code types most makers start with."
  - "Apps connect to Microsoft Dataverse or to online and on-premises sources such as SharePoint, Excel, SQL Server and Dynamics 365."
  - "Building apps is free at make.powerapps.com, but running them needs a license; a Power Apps trial lasts 30 days."
  - "Premium connectors, custom connectors, on-premises gateways and Dataverse require a standalone Power Apps plan."
  - "Sharing an app does not share its data: users also need permissions on each data source, such as Dataverse security roles."
faq:
  - q: "Is Power Apps free?"
    a: "Building is free: Microsoft says you can build Power Apps for free by signing in at make.powerapps.com. Running apps needs a license. Many Microsoft 365 plans let users run apps that extend Microsoft 365 with standard connectors, while premium connectors and Dataverse need a standalone Power Apps plan."
  - q: "Do I need to know how to code to use Power Apps?"
    a: "No. Canvas apps use Power Fx, a formula language that works like Excel formulas, and model-driven apps are configured rather than coded. Developers can extend apps with code, and code apps let them build the whole app in frameworks such as React or Vue."
  - q: "Can people outside my organization use a Power Apps app?"
    a: "Power Apps is built for internal users. Canvas apps can be shared with guest users in some scenarios, but for customers and partners Microsoft offers Power Pages, which is designed for external websites."
  - q: "What happened to Dataverse for Teams?"
    a: "Microsoft lists Dataverse for Teams environments as deprecated. Starting November 15, 2026, you can't create new Dataverse for Teams environments, so new Teams-based apps should use a regular Dataverse environment or another data source."
  - q: "Where can I practice without touching production?"
    a: "Use the 30-day trial or the Power Apps Developer Plan, which is meant for learning and building, not for production. Note that starting November 15, 2026, signing up for the Developer Plan no longer creates a developer environment."
---

Power Apps is Microsoft's low-code platform for building custom business apps. Microsoft defines it as "a suite of apps, services, and connectors, as well as a data platform" for building apps for your business needs. You design screens or a data model, connect your data, and share the app with colleagues in a browser, on a phone or in Teams.

Power Apps is one part of the **Microsoft Power Platform**, next to Power Automate (workflow automation), Power BI (reporting) and Power Pages (external websites). Building an app is free; running it needs a license. Below you'll find the three app types, the data sources, the license rules and the cases where Power Apps is the wrong tool.

## What is Power Apps used for?

Power Apps is used to replace spreadsheets, paper forms and email-based processes with small, secure business apps for employees. Typical examples are equipment check-out, inspection checklists, expense or leave requests, asset registers and project trackers.

Microsoft describes four audiences: app users who run apps, makers who build them, admins who govern them, and developers who extend them with code. A maker is usually a business user who knows the process, not a professional developer. That is the real value: the person who owns the problem can build the first version of the fix.

My rule of thumb: Power Apps fits best when the users are inside your organization, the data already lives in Microsoft 365 or Dataverse, and the app would otherwise take weeks to get on a developer's backlog.

## What types of Power Apps are there?

Power Apps offers three app types: canvas apps, model-driven apps and code apps. Canvas and model-driven apps are low-code; code apps are for professional developers.

| App type | Starts from | Data | Built with | Best for |
|---|---|---|---|---|
| Canvas app | A blank screen | Dataverse plus many connectors (SharePoint, Excel, SQL Server and more) | Drag and drop, Power Fx formulas | Task-focused and mobile apps with a custom look |
| Model-driven app | Dataverse tables and relationships | Microsoft Dataverse | Configuration of forms, views and dashboards | Record-heavy processes with related data |
| Code app | A code project in an IDE such as Visual Studio Code | Power Platform data sources and 1,500+ connectors | React, Vue and other frameworks | Developers who want full control of UI and logic |

A **canvas app** gives you full control over layout and design. A **model-driven app** generates its interface from your data model, so you focus on tables, not pixels. A **code app** is a custom web app that still runs on the managed Power Platform, with Microsoft Entra authentication and data policies applied.

## Where does Power Apps get its data?

Power Apps connects either to Microsoft Dataverse or to many online and on-premises data sources, such as SharePoint, Microsoft 365, Dynamics 365 and SQL Server. Canvas apps can combine several sources in one app; model-driven apps require Dataverse.

**Microsoft Dataverse** is the data platform underneath Power Apps. It stores data in tables with relationships, business rules and role-based security, and Dynamics 365 apps use the same platform. If you are new to it, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

For a first app, a SharePoint list or an Excel table is enough. If you use Excel, format the data as a table and store the file in the cloud, for example in OneDrive for Business: Power Apps connects only to Excel files stored in the cloud. When a list grows into related records with security needs, plan the move to Dataverse early.

## How do you create an app in Power Apps?

You build apps at make.powerapps.com, and building is free; running the app needs a license. There are three common starting points:

1. **Describe the app to Copilot.** Copilot in Power Apps generates an app and a data model from a natural-language description.
2. **Start with data.** Upload an Excel or CSV file, which Power Apps converts into a Dataverse table, or connect to an Excel file in cloud storage.
3. **Start from a blank canvas.** Add screens, controls and data yourself.

Canvas app logic is written in [Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/), the formula language that reads like Excel formulas. Once the app is saved and published, you share it with users or Microsoft Entra security groups. Users can run it in a browser, in the Power Apps mobile app or in [Microsoft Teams](https://www.m365.fm/community/u/mirko-p/blog/how-to-integrate-power-apps-with-teams/).

One trap for beginners: sharing an app does not share its data. Users also need access to each data source, such as Dataverse security roles or permissions on the SharePoint list or Excel file.

## Is Power Apps free, and what license do you need?

Building apps is free, but running them needs a license; Microsoft offers a 30-day trial. Which license you need depends on the connectors and data your app uses.

- **Microsoft 365 plans:** users can run apps that extend and customize Microsoft 365 with standard connectors, such as SharePoint.
- **Standalone Power Apps plan:** required for premium connectors (SQL Server, Azure SQL and Dynamics 365 are examples), custom connectors and on-premises gateways, and to run apps with Dataverse. In practice that means [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) or a per app plan. Users who run code apps also need Power Apps Premium or another premium entitlement, such as pay-as-you-go.
- **Developer Plan:** free for learning and building, but not intended for production use.

My recommendation: decide the data source before you build. A SharePoint-based canvas app and a Dataverse-based app look similar to users but have very different license costs.

## Is Power Apps secure?

Power Apps uses Microsoft Entra ID for sign-in, so users open apps with their existing work account. Admins govern the platform in the Power Platform admin center.

Two controls matter from day one. **Environments** separate development, test and production. **Data policies** (often still called data loss prevention or DLP policies) control which connectors makers may use. If a data policy blocks a connector, a maker can't save an app that uses it. Microsoft says policy changes usually take effect within an hour; in extreme cases, full enforcement can take up to 24 hours.

## What is Copilot in Power Apps?

Copilot in Power Apps lets makers describe an app in plain language and generates the app and data model. App users can also ask questions in everyday language through the Copilot control for canvas apps and Copilot for model-driven apps.

Some Copilot features are in preview, and Microsoft states that preview features aren't meant for production use. Preview Copilot features are on by default, but admins can turn them off for an environment or a tenant. Generally available Copilot features are on by default and can be turned off only by Microsoft Support.

## When should you not use Power Apps?

Don't use Power Apps for public websites or customer portals; use [Power Pages](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) instead. In my experience, it is also a poor fit for graphics-heavy apps, games, or apps that need consumer-grade performance.

In short: if the users are employees and the job is "view, enter, approve or track data", Power Apps is the right starting point. If it's not, look elsewhere before you build.

## Sources

- https://learn.microsoft.com/en-us/powerapps/powerapps-overview
- https://learn.microsoft.com/en-us/training/modules/introduction-power-apps/2-describe-power-apps
- https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/get-started-create-from-data
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/ai-overview
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app
- https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-driven-app-overview
- https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq
- https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention
- https://learn.microsoft.com/en-us/power-platform/admin/about-teams-environment
