---
title: "AI Approvals in Copilot Studio: Build a Multistage Agent Flow"
summary: "AI approvals in Copilot Studio let an AI stage approve or reject a request by your rules, then route it to managers. Setup steps, limits and pitfalls."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [copilot-studio, agent-flows, multistage-approvals, human-in-the-loop, dataverse, copilot-credits]
video: 79Uf3D_6VRw
video_title: "Build an AI-Powered Approval System in Microsoft Copilot Studio"
video_date: 2026-10-26
keypoints:
  - "AI approvals in Copilot Studio run inside the Run a multistage approval action, which exists only in agent flows and is documented as a preview."
  - "An AI stage returns Approve or Reject with a written rationale. If it can't decide, it returns Analysis failed."
  - "Manual stages send the request to people as First to respond or Everyone must approve. Conditions between stages can approve, reject, skip or reroute."
  - "The same approver can't be assigned to more than one stage. Microsoft says doing so makes the flow fail."
  - "Without Copilot Credits assigned to the environment, an approval with an AI stage stalls and doesn't proceed."
  - "Multistage approvals don't support ALM or sharing yet. Imported or shared flows must recreate the approval."
faq:
  - q: "Can the AI stage read receipts and other documents?"
    a: "Yes. Microsoft Learn says AI stage instructions can reference documents, images, text and knowledge. Documents must be passed in base64 format, and Learn suggests the Power Fx string function when a connector doesn't return base64. Files should be clear, unprotected and readable."
  - q: "Does the AI stage learn from past approvals?"
    a: "No. The FAQ for AI approvals states that AI approvals don't adapt from each approval and only change behavior when you update the prompt. They also have no access to real-time information beyond the inputs you pass in."
  - q: "Where can I see why the AI approved or rejected a request?"
    a: "In Power Automate, open Approvals and then History, select the completed approval and read the decision and rationale in the right pane. The prompt builder activity page also shows each run's input and the output as JSON."
  - q: "Can approvers respond from Teams or Outlook?"
    a: "Yes. Learn lists the Microsoft Teams approvals app, Outlook and the Power Automate portal as places where approvers respond to the manual stages of a multistage approval."
  - q: "Which decisions should not go to an AI stage?"
    a: "Microsoft's FAQ says AI approvals weren't designed for decisions that affect health, safety, finances or legal status, such as loan approvals or medical authorizations. For financial, legal, personnel or compliance-critical processes, Learn asks you to make sure a human stage is always reached."
---

AI approvals in Copilot Studio are approval steps where an AI model checks a request against your written rules and returns Approve or Reject with a rationale. You build them with the **Run a multistage approval** action in an agent flow, combine the AI stage with manual stages for managers, and add conditions that decide who sees what. You need an agent flow and Copilot Credits assigned to the environment, and the feature is still in preview.

The video shows an expense claim process. This article covers the setup steps, how to write the AI instructions, manager routing, receipts, costs and the limits that break real deployments.

## What are AI approvals in Copilot Studio?

An AI approval is an **AI stage** inside a multistage approval. Microsoft's FAQ describes it as an automated decision step that evaluates requests against business rules and returns "Approved" or "Rejected" with a rationale.

A multistage approval combines three building blocks:

| Building block | What it does | Who decides |
|---|---|---|
| AI stage | Applies your instructions to inputs, documents and images | The selected AI model |
| Manual stage | Sends a request with Title, Assigned to and Details; type First to respond or Everyone must approve | People |
| Condition | Placed between stages; can approve, reject, skip stages or route to another stage | Your rules |

Two facts decide whether you can use AI approvals today. The feature is available only in [agent flows](https://www.m365.fm/entity/agent-flows/), not in classic Power Automate cloud flows, and Learn marks it as preview, which Microsoft says isn't meant for production use. If you're unsure which flow type fits, read [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).

## How do you set up an AI approval stage?

Add the **Run a multistage approval** action from the **Human review** section, select **Set up the approval**, then add an **AI stage** and write its instructions. Test it with sample inputs before you connect real data.

1. In the agent flow designer, select **+** and add **Run a multistage approval**.
2. Select **Set up the approval**, then add a stage and choose **AI stage**.
3. Write the instructions. Type **/** or select **Add content** to add an input, choose its type and upload a sample. You can't use flow tokens inside the approval until you have created inputs for them.
4. Pick a model and select **Test**. The **Approval decision** pane shows the result and the rationale.
5. Set **Next step based on decision**. By default, approved continues, rejected ends the process and no decision continues to the next stage.

After you save, the inputs appear on the action card, where you map them to trigger values such as the amount and date from your Dataverse row.

### How should you write AI approval instructions?

Write measurable rules and phrase them in one direction. Microsoft's best practices say to focus on reasons to approve or reasons to reject, not both, and to avoid relative dates.

Good: "Reject if the Amount input is above 500, if no receipt is provided, or if the purchase date is more than 30 days before the submission date."

Weak: "Approve reasonable recent expenses."

My rule of thumb: if two colleagues would argue about a rule, the model will be inconsistent on it too. Turn it into a number, a list of allowed values or a human stage.

## How do you add manager and admin approval stages?

Add a **Manual stage** after the AI stage and fill **Assigned to** dynamically. Then add a **Condition** that sends higher amounts to a second human stage.

For the manager, look up the submitter and pass their UPN to **Get manager (V2)** from the Office 365 Users connector. The V1 action is deprecated. Map the manager's email into the manual stage so the routing follows your directory instead of a hard-coded name.

For the threshold, select **+** between two stages, add a **Condition** with an input on the left side (for example the claim amount), and define what happens when it is met or not met.

The pitfall that costs the most time: **don't assign the same person to more than one stage**. Learn states this makes the flow fail. If a team lead is both the manager of a claimant and the compliance approver, the run breaks. Use a group or a dedicated role mailbox for the admin stage, or add a condition that skips that stage.

## How do you pass receipts to the AI stage?

Download the file in the flow and map it into the approval as base64. Learn says documents used in approvals must be in base64 format.

In Dataverse, the **Download a file or an image** action takes a table name, row ID and column name and returns **File or image content**. If the content isn't base64, Learn recommends the Power Fx `string` function. Then extend the instructions, for example: "Reject if the receipt total or date doesn't match the Amount and Purchase date inputs."

Trigger timing matters. The Dataverse trigger **When a row is added, modified or deleted** can fire before a file is attached. Its **Select columns** option limits update runs to listed columns, but Microsoft documents it for scalar types such as text, number, date/time and choice, and doesn't name file columns. My recommendation: set a status column (for example "Submitted") after upload and trigger on that column.

## What do AI approvals cost and what are the limits?

An AI stage needs Copilot Studio [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) assigned to the environment. Without them, the approval stalls.

Microsoft's billing page lists agent flow actions at 13 Copilot Credits per 100 actions, and AI tools inside agent flows are metered separately. Test runs that you start in the flow designer don't consume capacity for agent flow actions, but the AI tools inside the flow are still metered.

Known limitations from Learn:

- Only base64 file contents work in AI stage file inputs, and file attachments aren't supported.
- ALM isn't supported. Imported flows must recreate the multistage approval, so a classic dev-to-prod solution import won't carry it over.
- Sharing isn't supported. Recipients of a shared flow must recreate the approval.
- An approver in a different environment can make the approval fail. Add that user to the environment in the Power Platform admin center.

If approvals run longer than a month, also look at [patterns for Power Automate approvals beyond 30 days](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/).

## When should a human always decide?

Whenever the decision affects finances, legal status, personnel or compliance in a way you can't easily reverse. Microsoft's FAQ says AI approvals weren't designed for decisions that affect health, safety, finances or legal status and warns that outputs aren't always 100% accurate. For financial, legal, personnel and compliance-critical processes, Learn asks you to make sure a human stage is reached.

My recommendation: let the AI stage reject clear rule violations and pass everything else to a person. Write the result back to the Dataverse row with an update action, and review the prompt builder activity log every few weeks to see which rules cause the most rejections.

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/faqs-ai-approvals
- https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management
- https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger
- https://learn.microsoft.com/en-us/power-automate/dataverse/upload-download-file
- https://learn.microsoft.com/en-us/connectors/office365users/
