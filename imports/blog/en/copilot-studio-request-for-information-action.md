---
title: "Copilot Studio Request for Information: Pause Flows for Input"
summary: "Copilot Studio request for information pauses an agent flow, asks a person in Outlook for missing data and resumes with the answer. Setup, limits, patterns."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot-studio, agent-flows, human-in-the-loop, outlook-actionable-messages, dataverse, copilot-credits]
video: 0waxvyHoD1o
video_title: "Stop Breaking Co-Pilot Studio: Mastering RFI Actions"
video_date: 2026-10-24
keypoints:
  - "The request for information (RFI) action pauses a Copilot Studio agent flow, sends a form to people in Outlook and resumes with their answers."
  - "You add it in the agent flow designer under Human review > Request for information. Learn documents it for agent flows."
  - "RFI supports five input types: Text, Yes/No, Email, Number and Date, with optional fields, placeholders and dropdowns for text."
  - "You can assign several people, but only the first response is used. Requests can't be sent to users outside your tenant."
  - "The Human in the loop connector reference still labels Request for information as preview, and Learn documents no timeout for it."
  - "My rule of thumb: let an AI prompt detect missing data and let the RFI collect the real value from a named person."
faq:
  - q: "Can I send a request for information to a guest or external partner?"
    a: "No. Microsoft Learn states that requests can't be sent to users outside your tenant. The connector reference also notes that actionable Outlook approval emails aren't supported for guest users. For external partners, collect the data through a form or portal and validate it in the flow."
  - q: "What happens if nobody answers the request?"
    a: "Learn documents no timeout or expiration for a pending request, so the run simply keeps waiting. Plan for it: build a reminder or escalation path, and give the business owner a list of runs that are still waiting so they can close them."
  - q: "Why do my RFI outputs show up wrapped in double braces?"
    a: "This is a known issue on Learn. The action can return outputs wrapped in {{ }} when you reference the parameters later in the flow. Microsoft's fix is to name your inputs without spaces, for example ExpectedDuration instead of Expected duration."
  - q: "Can I use the request for information action in a Power Automate cloud flow?"
    a: "Learn describes the action as available in agent flows, which you build and manage in Copilot Studio. In a classic cloud flow, the usual pattern is a Power Automate approval with custom responses or a form. Agent flows consume Copilot Studio capacity (Copilot Credits) instead of Power Automate billing."
  - q: "Does a request for information cost Copilot Credits?"
    a: "The RFI step is an agent flow action, and agent flow actions are billed at 13 Copilot Credits per 100 actions. Runs started through the When an agent calls the flow trigger by a Microsoft 365 Copilot licensed user are not charged. Autonomous runs and other triggers use the standard rate."
---

The Copilot Studio request for information action pauses an agent flow, sends a short form to one or more people in Outlook, waits for the first answer and then continues with the values they entered. You add it under **Human review** > **Request for information** in the agent flow designer.

Use it when the flow is missing a fact, not a decision. The video calls it a "human firewall". That fits: an AI prompt can tell you a form is incomplete, but only a person can supply the real value.

## What is the Copilot Studio request for information action?

Request for information (RFI) is a human-in-the-loop action in Copilot Studio agent flows. It pauses the flow, collects input from designated reviewers and makes that input available to the next steps.

The action belongs to the **Human in the loop** connector, published by Microsoft. That connector has two actions: **Request for information** and **Run a multistage approval**. The connector reference labels both as preview. The Learn article "Request information from human review in agent flows" is the main documentation.

RFI is not an approval. An approval asks "yes or no?". An RFI asks "what is the value?", such as a repair estimate or a safety clearance date.

## How do you add a request for information to an agent flow?

Open the agent flow, select **Insert a new action** where the flow should wait, then select **Request for information** under **Human review**. Fill in the three main fields, then add your inputs.

1. **Title:** the subject line of the Outlook email, for example "Missing details for HQ access request 4711".
2. **Message:** the note that explains why the person gets the request.
3. **Assigned to:** one or more email addresses. The connector also accepts UPNs or Microsoft Entra user IDs, separated by semicolons.
4. **Add an input** for each value you need and pick the type.
5. Save, publish and select **Test**. The flow pauses and the request lands in Outlook. After the reviewer selects **Submit**, the flow resumes.

Each input becomes dynamic content for later actions, for example to update a [Dataverse](https://www.m365.fm/entity/dataverse/) row.

| Input type | Underlying type | Typical use |
|---|---|---|
| Text | string | Description, reason, free text; can become a single- or multi-select dropdown |
| Yes/No | Boolean | "Safety briefing completed?" |
| Email | email address | Host or escalation contact |
| Number | integer | Number of guests, amount |
| Date | date | Visit date, assessment date |

Every input can be made optional and can carry placeholder text that tells the reviewer what to enter.

## What are the limits of request for information in Copilot Studio?

Learn and the connector reference document these limits:

- **Outlook only.** Learn states that all requests are currently sent through Outlook.
- **Inside your tenant only.** Requests can't be sent to users outside your tenant, and the connector reference notes that actionable Outlook approval emails aren't supported for guest users.
- **First response wins.** You can assign several people, but only the first response is processed. Later responses are ignored.
- **No documented timeout.** Learn doesn't describe an expiration for pending requests.
- **Output naming bug.** Outputs can come back wrapped in double braces if input names contain spaces.

My recommendation: assign one accountable person whenever the answer must come from a specific role. "First responder wins" is fine for a shared team mailbox, but it's weak evidence in an audit if you can't say who was supposed to answer.

## How do AI prompts and request for information work together?

An AI prompt detects that data is missing. The RFI collects the real value from a person. Together they form the loop the video describes: AI checks the logic, and a human confirms the facts.

A practical pattern for visitor access requests from Microsoft Forms:

1. The form response triggers the agent flow.
2. A prompt action checks the entry against your rules and returns JSON such as `{"valid": false, "reason": "expected duration missing"}`.
3. A condition branches on `valid`. If true, the flow writes the record.
4. If false, the RFI asks the requester for exactly the missing fields, with the AI's reason in the message.
5. The flow writes the confirmed values and sets the status from "needs info" to "valid".

Without step 4, the flow fails silently. It technically succeeds but writes null values or empty rows.

## When should you use RFI instead of an approval?

Use RFI when the flow lacks a fact. Use an approval when the flow has the facts and needs a decision.

| Situation | Use | Why |
|---|---|---|
| A form field is empty or unclear | Request for information | A person types the missing value into a structured field |
| A complete request needs a manager's yes or no | Approval | The outcome is a decision with an approver on record |
| Several roles must sign off in order | Run a multistage approval | Several approval stages run in one action |
| The data comes from someone outside your tenant | Form or portal, not RFI | RFI can't reach external users |
| An agent must answer a user in chat | Neither in the same flow | The agent waits only 100 seconds for a response |

For long-running approvals in cloud flows, see [Power Automate approvals beyond the 30-day limit](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/).

## Can an agent call a flow that waits for a request for information?

Yes, but not in a way that keeps the chat waiting. A flow added to an agent needs the **When an agent calls the flow** trigger and a **Respond to the agent** action, and Learn requires it to respond within the 100-second action limit with asynchronous response turned off. A person answering in Outlook usually takes longer.

My rule of thumb: put **Respond to the agent** before the RFI step ("Your request is recorded. We'll ask the host for details."), then let the flow continue in the background. Test this in your tenant before you rely on it. My comparison of [agent flows and Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/) explains the trigger and billing differences.

## How much does a request for information cost?

The RFI step is an agent flow action. Agent flow actions are billed at 13 [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) per 100 actions. Runs started through **When an agent calls the flow** while a Microsoft 365 Copilot licensed user interacts with the agent are not charged. Autonomous runs and flows with other triggers, such as a Forms trigger, use the standard rate. AI tools inside the flow, such as prompts, are metered separately. Testing in the flow designer or the agent's test chat doesn't consume capacity.

## How do you make RFI answers auditable?

Learn documents the input values as outputs, but not the responder's identity or a response timestamp. Check the raw `response` object in a test run before you rely on any extra field. Then write the confirmed values, the assignee, the flow run ID and the time the flow resumed into your Dataverse record. That gives auditors a trail from the first AI verdict to the confirmed value.

## Sources

- [Request information from human review in agent flows (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information)
- [Human in the loop connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/advancedapprovals/)
- [Agent flows overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview)
- [Add an agent flow to an agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-agent)
- [Copilot Credits billing rates and management (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management)
