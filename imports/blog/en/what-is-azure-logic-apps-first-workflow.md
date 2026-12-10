---
title: "What Is Azure Logic Apps? Build Your First Workflow"
summary: "What is Azure Logic Apps? A cloud service that runs low-code workflows of triggers, actions and 1,400+ connectors. Here's how to build your first one."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-logic-apps, connector, azure-portal, serverless-computing, azure]
video: F6DLtBxLabs
video_title: "Azure Logic Apps Tutorial: Automate Workflows Without Code"
video_date: 2026-10-21
keypoints:
  - "Azure Logic Apps is a cloud service for automating business workflows and integrating apps, data and systems with little or no code."
  - "Every Logic Apps workflow starts with exactly one trigger, followed by one or more actions."
  - "Microsoft lists 1,400+ prebuilt connectors; if none fits, the generic HTTP operation can call the service directly."
  - "Built-in connectors run natively on the Logic Apps runtime; managed connectors are Microsoft-hosted proxies that usually need an authenticated connection."
  - "A Consumption logic app holds only one workflow and runs in multitenant Azure; a Standard logic app can hold several stateful and stateless workflows."
  - "Run results for a Consumption workflow are on the logic app's Overview page under Runs history, with statuses such as Succeeded, Failed and Running."
faq:
  - q: "Do I need to write code to use Azure Logic Apps?"
    a: "No. You build workflows in a visual designer in the Azure portal by adding a trigger and actions. Behind the designer, every workflow is a JSON definition that you can open in Code view, which helps when you need expressions or want to fix a value the designer encoded oddly."
  - q: "Can one Consumption logic app contain several workflows?"
    a: "No. Microsoft states that a Consumption logic app resource can have only one workflow. If you need several related workflows in one resource, a Standard logic app can hold multiple stateful and stateless workflows."
  - q: "Can I start from a template instead of a blank workflow?"
    a: "Yes. In a Consumption logic app, open Development Tools and select Logic app templates to browse the gallery. After you pick a template, you name the workflow, create the connections it needs and fill in its parameters, then edit it in the designer."
  - q: "How do I rerun a workflow that failed?"
    a: "Open the logic app's Overview page, select Runs history, pick the run and select Resubmit. The resubmitted run uses the same workflow version as the original run, even if you changed the workflow since then, so fix the cause first and test with a fresh run."
  - q: "Can Azure Logic Apps run AI agents?"
    a: "Yes. Logic Apps supports agentic workflows in which a large language model works through an agent loop and uses connector actions as tools. Microsoft marks the Consumption agentic capability as preview, so check the current status before you rely on it in production."
---

Azure Logic Apps is a cloud service for automating business workflows and connecting apps, data and systems across cloud and on-premises environments with little or no code. You build a workflow from one trigger and a chain of actions, using prebuilt connectors for services such as Outlook, SharePoint or SQL. Your first workflow takes a few minutes in the Azure portal.

This guide explains the core terms, the two main hosting options and the exact steps for a first workflow, based on Microsoft Learn as of December 2026.

## What does Azure Logic Apps do?

Azure Logic Apps is an integration platform in [Azure](https://www.m365.fm/entity/azure/) that runs "when this happens, do that" workflows for you. Microsoft hosts the runtime, so you design the process instead of building servers, authentication and retry logic.

Think of it as the mail room between your systems. SharePoint doesn't know about Teams, and your database doesn't know about your CRM. A logic app listens for an event in one system and moves the information to the next.

Four terms carry the whole model:

- **Logic app:** the Azure resource you create to hold a workflow.
- **Workflow:** a series of operations that defines a task or business process.
- **Trigger:** the first operation. It defines the condition that starts a run, for example a new email or a new file in storage.
- **Action:** every operation after the trigger, such as sending an email, writing a row or calling an API.

A workflow always starts with exactly one trigger, followed by one or more actions. Between them you can add control logic: a **Condition** action splits the flow into **True** and **False** paths, a switch handles more than two cases, and loops repeat actions over a list.

## What are connectors in Azure Logic Apps?

A [connector](https://www.m365.fm/entity/connector/) is a prebuilt set of triggers and actions for one service. Microsoft lists 1,400+ prebuilt connectors for Azure services, Microsoft 365, external apps, databases and on-premises systems.

Connectors come in two kinds, and the difference matters for performance and setup:

| | Built-in connectors | Managed connectors |
|---|---|---|
| Where they run | Natively inside the Logic Apps runtime | Hosted and managed in Azure by Microsoft |
| Designer group | **In app** | **Shared** |
| Typical examples | Recurrence, Sliding Window, HTTP triggers | Office 365 Outlook, Salesforce, GitHub |
| Authentication | Depends on the connector; some support managed identity | Most need an authenticated connection |

If no connector exists for a service, the generic HTTP operation can send the request directly. For OAuth connections such as Office 365 or GitHub, Logic Apps stores access and refresh tokens, not passwords. Those tokens can expire or be revoked, which in my experience is a frequent reason a working workflow suddenly fails.

## Consumption or Standard: which should you start with?

Start with Consumption. It is the option Microsoft describes as easiest to get started with: fully managed, multitenant and billed per execution.

| | Consumption | Standard |
|---|---|---|
| Runs in | Multitenant Azure Logic Apps | Single-tenant Azure Logic Apps, App Service Environment v3, or your own infrastructure (hybrid) |
| Workflows per logic app | One | Several, stateful and stateless |
| Billing model | Pay per execution | Hosting plan with a pricing tier |
| Virtual networks and private endpoints | Not listed as a Consumption benefit | Integrated support |
| Limits | Defaults managed by the service; some values can be changed | Defaults for many limits can be changed |

My rule of thumb: build and learn on Consumption. Move a workflow to Standard only when you have a concrete need, such as private networking, several workflows that belong together, or data that must stay in one region. For a real Standard scenario, see [connecting Logic Apps Standard to Dataverse over private endpoints](https://www.m365.fm/community/u/mirko-p/blog/connect-logic-apps-standard-to-dataverse-vnet-private-endpoints/).

## How do you create your first Azure Logic Apps workflow?

You create a Consumption logic app in the Azure portal, open the designer, add a trigger, add an action, save and run. Microsoft's quickstart uses an RSS feed and an Outlook email, which is a good first test because it needs no admin rights on SharePoint or Teams.

**Prerequisites:** an Azure subscription and an email account. With a work or school account you use the **Office 365 Outlook** connector; with a personal Microsoft account you use **Outlook.com**.

### Step 1: Create the logic app resource

1. Sign in to the [Azure portal](https://www.m365.fm/entity/azure-portal/), search for **logic app** and select **Logic apps**.
2. Select **Add**, then choose **Consumption (Multi-tenant)** and **Select**.
3. On **Basics**, pick the **Subscription**, create a **Resource Group**, enter a **Logic App name** and choose a **Region**. Keep **Enable log analytics** at **No** for a test.
4. Select **Review + create**, then **Create**, then **Go to resource**.

### Step 2: Add the trigger

Under **Development Tools**, open the designer and add the **RSS** trigger **When a feed item is published**. Enter a feed URL that doesn't require authentication, choose **PublishDate** as the property that marks new items, and set **Interval** to **30** and **Frequency** to **Minute** (30 minutes is the minimum for this trigger). Select **Save**.

The quickstart then asks for one fix: the RSS trigger double-encodes the feed URL by default. On the designer toolbar, open **Code view**, remove one of the two `encodeURIComponent()` calls in the `feedUrl` line, select **Save**, and switch back to **Designer**.

### Step 3: Add the action

Add **Send an email** from **Office 365 Outlook** (or Outlook.com). Sign in when the designer asks you to create the connection. Put your own address in **To**, and use the dynamic content picker to insert **Feed title**, **Feed published on** and **Primary feed link** into the subject and body. Select **Save**.

If you pick an output that is an array, the designer wraps your action in a **For each** loop automatically. That is expected, not an error.

### Step 4: Run and check the result

On the designer toolbar, open **Run** and select **Run**, or wait for the next interval. Then go to the logic app's **Overview** page and select **Runs history**. Each run shows a status such as **Succeeded**, **Failed**, **Running** or **Waiting**. Select a run to see the inputs and outputs of every step.

When you're done testing, delete the resource group so nothing keeps polling.

## What should your second workflow be?

Pick one task you already do by hand that moves information between two systems. Good candidates are a Teams post when a document lands in a SharePoint library, saving email attachments to OneDrive, or a daily summary from a list. You can also open **Logic app templates** under **Development Tools** and start from a gallery template.

My recommendation: keep the first real workflow to one trigger and two or three actions, and add a **Condition** only after the simple path runs cleanly for a week. If your team already lives in Microsoft 365 and only needs personal automations, [Power Automate](https://www.m365.fm/entity/power-automate/) may be the shorter path; this [beginner's guide to Power Automate and Teams workflows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-and-teams-workflows-beginners-guide/) shows that route.

## Where is Azure Logic Apps headed with AI agents?

Logic Apps now supports agentic workflows. An agent uses a large language model in a loop, chooses which connector actions to call as tools, and can run autonomously or in a chat. Microsoft describes classic, nonagent workflows as the best fit for stable, rule-based and repetitive tasks, while agents can adapt to unexpected events, pick tools based on prompts and handle unstructured data. The Consumption agentic capability is still in preview.

## Sources

- [What is Azure Logic Apps? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview)
- [Quickstart: Create an example Consumption workflow](https://learn.microsoft.com/en-us/azure/logic-apps/quickstart-create-example-consumption-workflow)
- [What are connectors in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/connectors/introduction)
- [Add conditions to workflows](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-control-flow-conditional-statement)
- [Monitor workflow run status and history](https://learn.microsoft.com/en-us/azure/logic-apps/monitor-logic-apps)
- [Create workflows from templates](https://learn.microsoft.com/en-us/azure/logic-apps/create-workflows-from-templates)
- [Agentic workflows in Azure Logic Apps](https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts)
