---
title: "Copilot in Power Automate: How to Use It and Where It Stops"
summary: "Copilot in Power Automate builds a cloud flow from a plain sentence, edits and explains it in the new designer and answers run questions in automation center."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [power-automate, copilot, desktop-flow, process-mining, power-platform-environment, azure-openai]
video: rgkFPpaaESU
video_title: "How to Use Microsoft Copilot in Power Automate: Beginner Guide"
video_date: 2026-11-22
keypoints:
  - "Copilot in Power Automate turns a natural-language description into a suggested trigger and one or more actions for a cloud flow."
  - "Copilot appears in four places: cloud flows, desktop flows, Process Mining and the automation center."
  - "In cloud flows, Copilot works only in the new designer, not in the classic designer."
  - "Microsoft recommends the prompt format 'When X happens, do Y' and naming connectors such as Outlook, Teams or Forms."
  - "Copilot supports only a subset of Power Platform connectors, and personal Microsoft accounts have no access to it."
  - "Copilot in the automation center keeps only the 10 most recent questions and works in Dataverse environments based in the United States."
faq:
  - q: "Why don't I see Copilot in Power Automate?"
    a: "Check three things. You need a work or school account, because personal Microsoft accounts have no access. Your environment must be in a supported region, and in Europe and other regions an admin may have opted out of cross-geo data sharing. Finally, the flow must be open in the new designer, since Copilot isn't available in the classic one."
  - q: "Can Copilot in Power Automate fix a failed flow?"
    a: "Not from the chat pane. Microsoft's FAQ says the cloud flow Copilot isn't equipped to fix flow errors. A separate feature in the new designer, troubleshoot in Copilot, gives a readable summary of an error during testing or in run history and suggests a fix when it can."
  - q: "Can Copilot write Power Automate expressions?"
    a: "Yes, with the expression assistant, which is a preview feature in the new designer. Open the expression editor with fx and select Create expression with Copilot. It can create an expression from a description, change an existing one or fix one that is broken, such as a missing parenthesis."
  - q: "Does Copilot in Power Automate work in languages other than English?"
    a: "It depends on where you use it. Microsoft's FAQ for cloud flows says the Copilot models support English only. For the automation center and desktop flows, Microsoft says Copilot is optimized for English with limited support for other languages. Write your prompts in English."
  - q: "Can an admin turn off Copilot in Power Automate?"
    a: "Yes, but the method depends on the region. In the regions with Copilot GPUs (United States, United Kingdom, Australia, India), an admin contacts Microsoft support to turn it off for the whole tenant, and Microsoft notes it can be turned off and on again at tenant level with a PowerShell script. In other regions, an admin can turn off cross-geo data sharing in the Power Platform admin center, which disables Copilot."
---

Copilot in Power Automate is the AI assistant that turns a plain-language description into a draft cloud flow: you describe what should happen, it proposes a trigger and actions, shows which connections need attention and opens the result in the designer. It also edits and explains flows, and it answers questions about past runs in the automation center. To start, sign in at `make.powerautomate.com` and select **Create with Copilot** on the Home page.

## Where does Copilot appear in Power Automate?

Copilot exists in four places, and each one does a different job.

| Where | What Copilot does there | Notes from Microsoft Learn |
|---|---|---|
| Cloud flows | Creates flows from a description, edits them, answers flow and product questions, suggests a flow description | New designer only |
| Desktop flows | Creates flows from natural language, generates scripts, analyzes flow activity, repairs automation errors, summarizes actions and subflows | Most of these features are in preview |
| Process Mining | Helps with data ingestion and summarizes process analytics | Part of [process mining](https://www.m365.fm/entity/process-mining/) |
| Automation center | Answers questions about cloud flow runs, desktop flow runs, work queues and documentation | Dataverse environments in the United States |

Most people start in cloud flows. For desktop flows, Microsoft states that natural-language flow creation is powered by Azure OpenAI Service.

## How do you create a flow with Copilot in Power Automate?

Sign in at `make.powerautomate.com`, select **Create with Copilot** on the Home page, describe the flow and review the trigger and actions Copilot suggests.

The steps Microsoft documents:

1. Make sure **Home** is selected in the left navigation.
2. Select **Create with Copilot** and describe the automation in the **What will your flow do?** field, then select the send arrow.
3. Copilot suggests a trigger and one or more actions. Select **Keep it and continue**, or add detail under **Add more details for Copilot to work with** and let it regenerate.
4. Check the connections. A green check mark means the connection is ready. A red exclamation mark needs your attention.
5. Select **Create flow**. The designer opens with the Copilot pane on the right.
6. Save the flow and test it.

A **trigger** is the event that starts a flow, such as an email arriving. **Actions** are the steps that run afterward. If you want the same result without Copilot, the [beginner guide to Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) walks through the Create button and templates.

## How do you write a good Copilot prompt for a flow?

Use the format "When X happens, do Y", be specific and name the connectors.

Microsoft's own example: "I want to process an email" gives Copilot almost nothing. "When an email arrives, post the subject to the 'Contoso' Teams General channel" names the trigger, the action and the destination.

My rule of thumb from building with it:

- **One request per prompt.** Build the trigger and first action, check them, then ask for the next step. Long chains in one sentence produce more mistakes.
- **Start with a verb.** Add, change, delete, explain. Microsoft's sample edit prompts follow this shape, for example "Delete action <action name>" or "Instead of email, I want to post message on Teams channel."
- **Give exact names.** Type the real SharePoint site, list and column names yourself instead of asking Copilot what your list contains.
- **Save before big edits.** In the new designer you can undo Copilot's changes, but a saved version is the safer checkpoint.

## What can Copilot do inside the flow designer?

In the designer, Copilot edits the flow you have open, explains it and answers product questions.

Useful requests include "What does my flow do?", "I want to send the email subject to Teams channel" or a check such as "Check if each of the SharePoint items being returned has a title that equals 'USB', and if so, send an email." Copilot can also create a description for the current flow, and it filters out questions that have nothing to do with Power Automate or the current flow.

For expressions, there is a separate expression assistant (preview). Open the expression editor with **fx** and select **Create expression with Copilot**. It can create, update or fix an expression. If you work with arrays and JSON, compare its output with [what Microsoft Learn documents about Parse JSON and expressions](https://www.m365.fm/community/u/mirko-p/blog/power-automate-parse-json-arrays-and-expressions-what-learn-documents/).

## What are the limits of Copilot in Power Automate?

Copilot supports only a subset of Power Platform connectors, works only in the new designer and, according to Microsoft's FAQ, isn't equipped to fix flow errors from the chat.

The documented limits in one place:

- **Connectors:** only a subset of the connectors in Power Platform.
- **Designer:** new designer only. Some flows can't be edited with Copilot, for example flows with comments or a Power Apps V1 trigger. If your screen looks different from a tutorial, check which designer is active.
- **Language:** the cloud flows FAQ says the models support English only.
- **Accounts:** personal Microsoft accounts have no access. You need a work or school account.
- **Regions:** enabled by default in the United States, United Kingdom, Australia and India. In Europe and all other regions, including France and Canada, it's on by default through cross-geo data sharing (Europe uses GPUs in Sweden and Switzerland) unless an admin opts out.
- **Errors:** the chat pane doesn't fix errors. The separate **troubleshoot in Copilot** feature in the new designer summarizes an error during testing or in run history and suggests a fix when possible. Microsoft notes it might not work in all scenarios.

My recommendation: treat every Copilot draft as a draft. Open each action, check the dynamic content it picked and run a test with real data before you turn the flow on for others.

## How does Copilot in the automation center answer run questions?

In the automation center, Copilot translates your question into a Dataverse FetchXML query, runs it under your own permissions and shows the result as a table or chart.

It covers cloud flow run logs, desktop flow run logs, work queue data and documentation questions (the last one in preview). Examples from Microsoft: "How many flows failed yesterday?" or "Show me the most frequent run errors last month." You can open the query with **Show code**, edit it and select **Run**.

Two limits matter. It's available only in Dataverse environments based in the United States, and it keeps track of only the 10 most recent questions. Microsoft warns that it might return wrong or incomplete data, so validate the query before you report a number to anyone. For runs that have aged out, see the [Power Automate run history](https://www.m365.fm/entity/power-automate-run-history/) entity.

## When should you build without Copilot?

Build by hand when the flow uses connectors Copilot doesn't support or has deep branching. Copilot saves the most time on simple trigger-and-action flows and on explaining flows you inherited. For logic that needs reasoning about varied input, compare the options in [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).

## Sources

- [Overview of Copilot in Power Automate](https://learn.microsoft.com/en-us/power-automate/copilot-overview)
- [Create your first cloud flow using Copilot](https://learn.microsoft.com/en-us/power-automate/create-cloud-flow-using-copilot)
- [FAQ for Copilot in cloud flows](https://learn.microsoft.com/en-us/power-automate/faqs-copilot)
- [Frequently asked questions about cloud flows with Copilot](https://learn.microsoft.com/en-us/power-automate/faq-copilot-cloud-flows)
- [Copilot in Power Automate for desktop](https://learn.microsoft.com/en-us/power-automate/desktop-flows/copilot-in-power-automate-for-desktop)
- [Use Copilot in automation center](https://learn.microsoft.com/en-us/power-automate/automation-center-copilot)
- [Create, update and fix expressions with Copilot](https://learn.microsoft.com/en-us/power-automate/expressions-copilot)
- [Troubleshoot in Copilot](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures#troubleshoot-in-copilot)
- [Region availability for cloud flows with Copilot](https://learn.microsoft.com/en-us/power-automate/regions-overview#region-availability-for-power-automate-cloud-flows-with-copilot)
- [Identify differences between the new designer and the classic designer](https://learn.microsoft.com/en-us/power-automate/flows-designer)
