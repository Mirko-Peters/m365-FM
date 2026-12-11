---
title: "What Is Power Automate? Flows, Connectors and RPA Explained"
summary: "What is Power Automate? Microsoft's service for automating repetitive tasks with flows: a trigger starts them, actions follow, connectors link your apps."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [power-automate, cloud-flows, desktop-flow, connector, rpa, power-platform]
video: UsJXLzbJD20
video_title: "Power Automate   Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Power Automate is Microsoft's service for automating repetitive tasks and business processes with workflows between apps and services, called flows."
  - "Every cloud flow has one trigger that starts it and one or more actions that run afterwards."
  - "Cloud flows come in three types (automated, instant and scheduled), and the trigger decides which type you build."
  - "Connectors provide the prebuilt triggers and actions that let a flow work with services such as SharePoint, Outlook or Teams."
  - "Desktop flows use robotic process automation (RPA) to click and type in web and desktop apps that have no connector, including legacy applications."
  - "The Free license lets you create cloud flows with standard connectors. Premium, on-premises and custom connectors need a standalone Power Apps or Power Automate license."
faq:
  - q: "Is Power Automate included in Microsoft 365?"
    a: "Partly. Microsoft 365 licenses include a limited set of Power Automate capabilities: cloud flows with standard connectors. Premium, on-premises and custom connectors need a standalone Power Apps or Power Automate license. With a work or school account you can also build desktop flows and run them locally, but triggering them from a cloud flow needs a premium account. Check the Power Platform Licensing Guide for the exact rights of your plan."
  - q: "Do I need to know how to code to use Power Automate?"
    a: "No. You build flows in a visual designer from templates, from a blank flow, or by describing the flow to Copilot if AI is enabled in your organization. Expressions help with data formatting later, but a first flow needs none."
  - q: "Does my computer need to be on for a flow to run?"
    a: "Not for cloud flows, which run in Microsoft's cloud. A desktop flow runs on a Windows machine, so that machine must be available when the flow runs. Running a desktop flow from a cloud flow, attended or unattended, needs a premium account and a Pro, Enterprise or Server edition of Windows."
  - q: "What is the difference between Power Automate and Azure Logic Apps?"
    a: "Both use the same idea of triggers, actions and connectors, and Microsoft documents the same connectors for both. Power Automate is part of Power Platform and is built at make.powerautomate.com. Azure Logic Apps is an Azure service for integration workflows that you create and run in an Azure subscription."
  - q: "Can Power Automate run on Windows Home editions?"
    a: "You can install Power Automate for desktop on Windows 10 Home and Windows 11 Home and build and run desktop flows locally. On these editions you can't trigger desktop flows from a cloud flow. ARM devices aren't supported."
---

Power Automate is Microsoft's service for automating repetitive tasks and business processes, and it is part of Microsoft Power Platform. You build flows: a trigger, such as a new email or a submitted form, starts the flow, and one or more actions follow, such as saving data to SharePoint or posting in Teams. Connectors link the apps, and desktop flows automate apps that have no connector.

## What is Power Automate used for?

Power Automate replaces manual copy-and-paste work between apps. Microsoft Learn describes it as a way to "create automated workflows between your favorite apps and services to synchronize files, get notifications, collect data, and more."

Typical first candidates:

- Saving Microsoft Forms responses to a SharePoint list and emailing the team.
- Sending a document in SharePoint to a manager for approval.
- Posting a daily summary of open tasks in Teams.
- Copying data from an old desktop application into Excel.

My rule of thumb: automate the task that annoys you every day, not the most impressive one. A two-step flow that runs 200 times a month saves more time than a complex flow that runs twice.

## How does a Power Automate flow work?

A flow is a trigger plus one or more actions. Microsoft defines a trigger as the event that starts a cloud flow and the conditions under which it runs. Actions are the steps the flow runs after the trigger fires. You can save a cloud flow once it has a trigger and at least one action, and you can add more actions later. Each action can use the output of earlier steps, so a single trigger can drive a whole process: a website contact form arrives, the flow looks up the right salesperson in a SharePoint list, sends a Teams message, creates a Planner task and logs the request in Excel.

## What are the types of Power Automate flows?

Microsoft Learn lists three kinds of flows: cloud flows, desktop flows and generative actions (preview). Cloud flows come in three types, and the trigger decides which one you build.

| Flow type | What starts it | Example | Runs where |
|---|---|---|---|
| Automated cloud flow | An event, such as an email arriving | Save every new invoice email attachment to SharePoint | Microsoft cloud |
| Instant cloud flow | Selecting a button or control | Send a reminder or an approval request from Teams or SharePoint | Microsoft cloud |
| Scheduled cloud flow | A time or recurrence | Daily data upload to SharePoint or a database | Microsoft cloud |
| Desktop flow | Started locally or from a cloud flow | Copy data from a legacy app into Excel | A Windows machine |
| Generative actions (preview) | Part of a flow | You describe the intent and AI picks the actions | Microsoft cloud |

Only the trigger differs between the three cloud flow types; the actions after it work the same way. If you can't decide, ask how the work starts today: by an event, by a person, or by the calendar.

## What are connectors in Power Automate?

Connectors are the components that let Power Automate talk to other services. Microsoft Learn says a connector gives you "a set of prebuilt actions and triggers" for a service such as SharePoint, Outlook or Teams, and the same connectors are used by Power Apps, Copilot Studio and Azure Logic Apps.

There are three groups to know:

- **Standard connectors** are available with every Power Automate license, including the Free license.
- **Premium connectors** include, among others, SQL Server, Azure SQL, Azure DevOps and the Dynamics 365 connectors. They need a standalone license.
- **Custom connectors** are ones you build yourself for any service with an API, for example from an OpenAPI definition.

More detail on the building block itself is in the [connector](https://www.m365.fm/entity/connector/) entry.

## What is the difference between cloud flows and desktop flows?

Cloud flows run on Microsoft's servers and use connectors. Desktop flows run on a Windows computer and work through the user interface, the way a person would.

Desktop flows are Power Automate's robotic process automation (RPA). According to Microsoft Learn, they can automate "legacy applications, such as terminal emulators, modern web and desktop applications, Excel files, and folders" by using UI elements, images or screen coordinates. You build them in Power Automate for desktop, a Windows application with a recorder and a drag-and-drop designer.

Points that catch people out:

- Supported operating systems are Windows 10 and 11 (Home, Pro, Enterprise) and Windows Server 2016 to 2025. ARM devices aren't supported.
- On Home editions you can only run desktop flows locally. Triggering them from a cloud flow doesn't work.

My recommendation: use a cloud flow whenever a connector exists, and keep desktop flows for systems without an API. UI automation breaks when a screen layout changes, so every desktop flow is a maintenance commitment. Read more in the [RPA](https://www.m365.fm/entity/rpa/) entry.

## Which license do you need for Power Automate?

The Free license lets you create cloud flows with standard connectors. Premium, on-premises and custom connectors require a standalone Power Apps or Power Automate license, according to Microsoft's licensing FAQ. Microsoft 365, Dynamics 365 and other Power Platform licenses include only a limited set of Power Automate capabilities.

| Need | License type (Microsoft Learn) |
|---|---|
| Cloud flows with standard connectors | Free license, or Microsoft 365 with limited Power Automate rights |
| Premium and custom connectors for one user | Power Automate Premium (user) |
| Desktop flows run locally, not triggered from the cloud | Work or school account (no premium license required) |
| Attended RPA (desktop flow with a person at the machine) | Power Automate Premium, which includes one attended bot |
| Unattended RPA on your own machine | Power Automate Process, one unattended bot per license |
| Unattended RPA on Microsoft-hosted machines | Power Automate Hosted Process |

A Process license assigned to a cloud flow lets it use premium and custom connectors regardless of the owner's license. Unattended RPA that automates Microsoft 365 apps can also require the Microsoft 365 - Unattended License. Check Microsoft's licensing guide for current prices.

## How do you get started with Power Automate?

Sign in at make.powerautomate.com, select **Create**, pick an automated, instant or scheduled cloud flow, choose a trigger, add an action and save. Then use **Test** and look at the inputs and outputs of each step if something fails.

The full walkthrough, including run history and common errors, is in [How to Use Power Automate: Build, Test and Fix Your First Flow](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/). If you work mainly in Teams, the [Power Automate and Workflows in Teams beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/power-automate-and-teams-workflows-beginners-guide/) shows how the Workflows app builds the same kind of flows. Background on the product is in the [Power Automate](https://www.m365.fm/entity/power-automate/) entry.

## Sources

- [Get started with Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/getting-started)
- [Types of Power Automate flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/flow-types)
- [Overview of cloud flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/overview-cloud)
- [Work with triggers and actions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/work-with-triggers-actions)
- [Connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/connectors)
- [What are connectors in Azure Logic Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/connectors/introduction)
- [Introduction to desktop flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/introduction)
- [Install Power Automate for desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/desktop-flows/setup)
- [Types of Power Automate licenses (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/types)
- [Power Platform licensing FAQs (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
