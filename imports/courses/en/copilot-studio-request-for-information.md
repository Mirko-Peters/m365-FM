# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Request for Information (RFI) Action Guide (57 characters) |
| Meta description | How the request for information action pauses a Copilot Studio agent flow, asks a person for missing data in Outlook and resumes. Steps, limits, patterns. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/` |
| Main keyword | Copilot Studio request for information |
| Search intent | Practical and informational: "How do I make a Copilot Studio agent flow stop and ask a person for missing input, and what are the limits?" Audience: Power Platform makers, automation architects, Copilot Studio admins |
| Secondary keywords | request for information action, RFI action Copilot Studio, human in the loop agent flows, Human in the loop connector, agent flow pause for human input, RFI vs approval, RFI Outlook actionable message |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,578 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot Studio request for information action agent flow" and "request for information Copilot Studio agent flows tutorial human in the loop Outlook". Page one is almost entirely Microsoft: the Learn article "Request information from human review in agent flows" in several locales, the Copilot blog post that announced the preview in August 2025, the Human in the loop connector reference and a training module on agent flows. Independent tutorials are rare; an industry news post (Cloud Wars) summarizes the announcement.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Request information from human review in agent flows" (last updated June 30, 2026) | 1,000 | exact menu path, five input types, first responder rule, Outlook only, no external users, braces known issue | no timeout guidance, no cost note, no design patterns, no comparison with approvals, does not mention the agent response window |
| microsoft.com Copilot blog "Introducing request for information" (August 2025) | 700 | use cases, screenshots of the Outlook form | announcement of a preview; no limits; no current status |
| learn.microsoft.com Human in the loop connector reference | 600 | action names, preview labels, throttling limits, known issues for the sender and guests | reference only, no guidance |

**Gaps this article fills:** No ranking page explains how to design around the RFI limits: what to do when nobody answers, how to keep an agent conversation from timing out while a flow waits, when to use an approval with custom responses or an AI prompt instead, how a run is billed, and how to log who confirmed which value. This article adds a decision table, a reminder and escalation pattern, an audit pattern, two worked examples and a test plan. Multistage and AI approvals belong to the next unit and are only compared here.

---

# Copilot Studio Request for Information: Pause Agent Flows for Human Input

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** The request for information (RFI) action lets a Copilot Studio agent flow pause, send a structured form to one or more people in Outlook, wait for the first answer and continue with the values they typed [1]. You add it under **Human review** > **Request for information** in the agent flow designer. As of December 2026, requests go only through Outlook, only to people inside your tenant, and the first response wins [1]. The connector reference still labels the action as preview [2].

> **Key takeaways**
> - RFI is for missing facts that only a person knows. It is not an approval and it does not make a decision for you.
> - Five input types are available: Text, Yes/No, Email, Number and Date, with optional fields, placeholders and dropdowns for text [1].
> - Only the first response is processed. Assign one accountable person when the answer must come from a specific role [1].
> - No timeout is documented for the action. Plan reminders, an escalation path and a clean end for runs that never get an answer.
> - If an agent calls the flow, respond to the agent before the RFI step. Agent flows that take too long to reply can fail the conversation [8].
> - Each run uses agent flow actions, billed at 13 Copilot Credits per 100 actions unless a Microsoft 365 Copilot licensed user starts it through an agent (as of December 2026) [5].

> **About this unit:** This is unit 15 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the request for information action in agent flows. The previous unit covers [Copilot Studio knowledge sources and agent governance](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-knowledge-sources/). The next unit builds [AI-assisted approvals with agent flows](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/).

## Why agent flows need a way to ask

Most automations fail on input, not on logic. A form arrives with an empty field or a purpose of "meeting". The flow does what it was built to do and writes bad data into Dataverse or a badge system. An AI prompt can spot that something is missing, but it cannot know the real value.

The two videos of this unit call the RFI action a "human firewall". They are two edits of the same 20-minute episode with the same chapters, so you only need to watch one. Their core idea holds up: a prompt interprets, an RFI verifies. The prompt tells you that the visitor's safety briefing is missing. The RFI asks the host to supply it, and the flow only continues once a named person has typed the answer.

Microsoft describes the action in three steps. It lets you "pause execution", "collect input from designated human reviewers before proceeding with subsequent steps" and "use input from human reviewers in subsequent steps" [1]. The use cases in the documentation are the ones where a wrong guess is expensive: insurance claims that lack a repair estimate, loan reviews that need a verification document, supplier certifications, contract clauses and security incidents [1].

## Where the RFI action lives and what it is today

The action is part of the **Human in the loop** connector, published by Microsoft for Copilot Studio. The connector has two actions: **Request for information (preview)** and **Run a multistage approval (preview)** [2]. The connector itself is listed in the Standard tier and is available in all Power Automate regions [2].

Three facts about scope, as of December 2026:

| Question | Answer |
|---|---|
| Where can I use it? | Only in Copilot Studio agent flows. The Learn page says the action "is available in agent flows" [1]. |
| Is it generally available? | The Learn page does not say preview, but the connector reference still labels the action "(preview)" [2]. The announcement in August 2025 introduced it as a preview [6]. Treat it as preview for production planning. |
| Which harness? | The Learn article applies to agents and agent flows on the standard harness [1]. |

Agent flows themselves are deterministic flows that you build and manage in Copilot Studio. They can be started manually, on a schedule, by events or by an agent, and their "Human in the loop" action group covers "approval requests or providing information" [3]. Agent flows don't need a Power Automate license; they are billed in Copilot Studio based on use [4]. Unit 17 of this course compares [agent flows with Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/) in detail, so this article keeps cost to what you need for RFI design.

## How an RFI request works from the reviewer's side

When the flow reaches the action, it sends an email through Outlook to the addresses in **Assigned to**. The subject is the **Title** you configured. The body holds your **Message** and a form with the inputs you defined. The reviewer fills in the fields and selects **Submit** [1]. The flow then resumes, and each input becomes a dynamic value that later steps can use [1].

Things the reviewer experiences, and that you should explain to them before go-live:

- The request is an actionable message in Outlook. "All requests are currently sent via Outlook only. More platforms might be added in the future" [1].
- Several people can receive the same request. Only the first submitted answer counts. "Subsequent responses aren't processed" [1].
- The connector's known issues, written for the approval side of the same connector, say approval emails always come from a standard Microsoft sender account and always show the flow's creator to prevent spoofing [2]. Tell reviewers what the sender and the creator name will look like, so they do not report the message as phishing.

## Add a request for information step: the exact path

These steps follow the Learn article as of its June 30, 2026 update [1].

**Create or open the flow**

1. Sign in to Copilot Studio at copilotstudio.microsoft.com.
2. Select **Flows** in the left navigation. This opens the **Workflows** page.
3. Select **New agent flow** and add a trigger, or open an existing agent flow in the designer.

**Insert the action**

4. Select **Insert a new action** at the point where you need the answer.
5. Under **Human review**, select **Request for information**.
6. Select the new node to open its configuration pane.

**Configure the request**

7. **Title:** the email subject. Make it unique and searchable, for example "Missing parking info for visit VIS-2026-0412".
8. **Message:** the note above the form. Say why the person gets it, what happens next and by when you need an answer.
9. **Assigned to:** one or more email addresses. You can use dynamic content, such as the host email from the trigger.

**Define the inputs**

10. Select **Add an input** and pick a type: **Text**, **Yes/No**, **Email**, **Number** or **Date** [1].
11. Give each input a descriptive name without spaces, such as `VisitDate` or `NeedsParking`. Names with spaces can cause the known issue where outputs come back wrapped in double braces `{{ }}` [1].
12. For each input, use the **…** menu to make it optional, add placeholder text, or turn a text input into a single-select or multi-select list [1].

**Use, save and test**

13. Reference the outputs in later steps as dynamic content.
14. Save and publish the agent flow, then select **Test**. The run pauses at the RFI step and sends the email. Answer it in Outlook and watch the run resume [1].

### Input design rules that save rework

| Rule | Why |
|---|---|
| Ask for one fact per input | A single free-text box called "Details" brings back the same mess you are trying to fix. |
| Prefer dropdowns over free text | A single-select list for "Building" or "Cost center" gives you values that match your Dataverse choices. |
| Use Yes/No for decisions of fact, not approval | "Does the visitor need parking?" is a fact. "Do you approve the visit?" is an approval and belongs to the next unit. |
| Make only truly optional fields optional | Every optional field is a null check you must handle later. |
| Put the format in the placeholder | "Enter the date of the on-site inspection" helps more than a label. |
| Keep it under five inputs | Long forms in email get abandoned. Split into two requests if you must. |

## Design around the limits

The documented limits are short. Each one has a design consequence.

| Limit (as of December 2026) | Source | What to do |
|---|---|---|
| First response is used, later ones are ignored | [1] | Assign one accountable person. If you assign a shared mailbox or several people, record who answered (see the audit pattern below). |
| Outlook only | [1] | Teams-first users may miss the mail. Add a Teams message before the RFI step that says "check your Outlook for a request from the visitor flow". |
| No users outside your tenant | [1] | Suppliers, customers and partners need another channel, such as a form or a portal. Do not try to route around it with forwarding. |
| Outputs wrapped in `{{ }}` | [1] | Name inputs without spaces. |
| No documented timeout | [1] | Build a reminder and an escalation branch. See the next section. |
| Connector throttling: 50 "Approval Create requests per flow" per 60 seconds | [2] | If one run sends many requests in a loop, pace the loop or split the work. The limit is listed for the whole connector. |
| Preview label on the connector action | [2] | Expect changes. Keep a test flow you can rerun after each Copilot Studio release. |

### What happens when nobody answers

The Learn article does not say how long an RFI waits [1]. For Power Automate cloud flows, Microsoft documents that run duration counts from the start of the run, including pending approval steps, and that "after 30 days, any pending steps will time out" [7]. Agent flows are a Copilot Studio plan for flows, and a cloud flow can be converted into one [3]. A 30-day ceiling is therefore a reasonable working assumption for agent flows too, but it is not documented for them. Test it in your tenant before you rely on it.

A run that waits for weeks is a problem even if it does not time out. The business process stalls, and nobody sees it. Use this pattern:

1. **Before the RFI:** write a "waiting for input" status to the Dataverse row, with the flow run ID and the assigned person.
2. **Reminder:** run a separate scheduled flow once a day. It finds rows that have waited longer than your service level, for example two business days, and sends a reminder in Teams with the request title.
3. **Escalation:** after a second threshold, the scheduled flow notifies the assignee's manager or a team queue.
4. **After the RFI:** set the status to "input received" and store the answer.
5. **On failure:** configure the next step to run after failure or timeout, set the status to "no answer" and notify the process owner. The [error handling unit](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/) shows how to build these run-after branches and alerts.

Keeping reminders in a separate flow avoids racing branches inside the waiting run. Our blog post on [Power Automate approvals beyond the 30-day limit](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/) covers parent and child patterns for very long waits.

### When an agent calls the flow

Many RFI flows start from an agent: a user asks the agent for something, and the agent calls an agent flow as a tool. To be callable, the flow must be a solution flow with the **When an agent calls the flow** trigger and the **Respond to the agent** action [4].

Here is the trap. An RFI can wait for hours. The agent cannot. Microsoft's Copilot Studio lab on human-in-the-loop expense claims warns that agent flows "can fail if they take longer than 2 minutes to respond to the agent" and recommends sending an early reply and letting the flow continue [8].

So, in an agent-started flow:

1. Validate the input and create the record.
2. Place **Respond to the agent** before the RFI. Return a short status, such as "Request VIS-0412 created. The host will be asked for missing details."
3. Run the RFI and the remaining steps after the response.
4. Tell the user how they will hear the outcome: an email, a Teams message, or a later question to the agent that reads the record.

The agent does not "wait" for the human. The flow does. Design the conversation for that.

## RFI, approval or AI prompt?

Three tools look similar in the designer. They answer different questions.

| Need | Best tool | Why |
|---|---|---|
| A fact is missing and only a person knows it | **Request for information** | Typed inputs, values flow into later steps [1] |
| A person must accept or reject something | **Approval** (standard Approvals connector or multistage approval) | Approval types such as "First to respond", "Everyone must approve" and sequential approvals exist for this [9] |
| A person must pick from a few outcomes | **Approval with custom responses** | You define the options; one or all approvers respond [9] |
| Messy text must be read and structured | **AI prompt** | Extracts and checks; cannot supply facts that are not there |
| The value can be looked up in a system | **Connector lookup** | Do not ask people what Entra ID, Dataverse or the HR system already knows |
| The user is in the chat right now | **Ask in the conversation** | Faster than an email; use RFI only when someone else must answer or the answer comes later |

The approvals comparison matters most. A standard Power Automate approval can be answered in Outlook, in a Teams adaptive card or in the Power Automate action center [9]. RFI is Outlook only [1]. If your "missing input" is really a choice among options, an approval with custom responses may reach people where they work. If you need typed values (a date, a number, an email), RFI is the better fit, because approvals return an outcome and comments, not structured fields.

The next unit, [approvals with agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/), builds multistage approvals with AI stages. A common design uses both: RFI first to complete the data, then the approval to decide.

### The AI plus RFI loop

The videos describe a governance loop: AI proposes, humans confirm. In practice it looks like this:

1. **Extract:** an AI prompt reads the incoming email or form and returns structured fields plus a list of missing or suspicious values.
2. **Check:** a condition tests that list. Complete and plausible requests skip the RFI.
3. **Ask:** incomplete requests go to an RFI with exactly the missing inputs, not the whole form.
4. **Record:** the answer, the responder and the run ID go into Dataverse.
5. **Continue:** the flow creates the record, books the resource or hands over to an approval.

This keeps people out of routine cases and in the cases where their knowledge matters. The [AI Builder unit](https://www.m365.fm/learn/course/power-platform-advanced/ai-builder-document-processing/) covers the extraction side.

## Build an audit trail people can trust

The videos say every RFI submission leaves a "forensic" trail. The documentation does not promise that on its own [1]. You get flow run history, and you can see the run's inputs and outputs, but that is not a business audit log. Build your own:

| Column in your log table | Value |
|---|---|
| Record ID | The business record, for example the visit or claim |
| Flow run ID | From the workflow run context, so you can open the run |
| Requested at | Timestamp before the RFI step |
| Assigned to | The address list you used |
| Answered at | Timestamp after the RFI step |
| Answer values | One column per input, or a JSON text column |
| Responder | See below |

**Who answered?** The Learn article lists the input parameters as outputs [1]. It does not say whether the action also returns the responder's identity. Check the dynamic content list of the action in your tenant. If no responder value appears, add a required **Email** input called `ConfirmedBy` and set the placeholder to "Your work email". That is weaker than a system value, but it is explicit and testable. With only one assignee, the assignee is the responder.

**Time zones.** The connector's known issues say approval timestamps are always shown in UTC [2]. Store UTC and convert only for display.

Keep the log in Dataverse with role-based access. The [Dataverse security unit](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/) explains how to keep a log table readable for auditors and not for every app user.

## What an RFI run costs

As of December 2026, agent flows consume Copilot Studio capacity. "Every action your agent flow executes consumes Copilot Studio capacity" [3]. The rate is 13 Copilot Credits per 100 agent flow actions [5]. On top of the flow actions, the call itself is billed: starting a flow from a topic adds one classic answer, and starting it through generative orchestration adds one autonomous action [3], which the rate page lists as an agent action at 5 Copilot Credits [5].

The licensed-user rule matters for RFI flows. Runs started through **When an agent calls the flow** while a Microsoft 365 Copilot licensed user is talking to the agent show "No charge". Runs started autonomously, for example by an event trigger, consume credits at the standard rate even if your users are licensed [5]. Test runs from the designer or the test chat don't consume agent flow capacity [3].

Waiting is not an action. A run that waits three days for an answer costs the same actions as one that gets an answer in three minutes. Reminder flows, however, are separate runs with their own actions.

**Enforcement:** when an environment has no credits left, new agent flow runs are blocked; runs already in progress complete normally [5]. A paused RFI run will therefore finish even if capacity runs out while it waits. New requests will not start until credits are back. Monitor usage under **Licensing** > **Copilot Studio** > **Agent flow actions** in the Power Platform admin center [3].

**A quick calculation.** A visitor flow with 25 actions per run, 400 runs a month: 400 × 25 = 10,000 actions = 1,300 Copilot Credits, about $13 at the pay-as-you-go price of $0.01 per credit [10]. Add any AI prompt usage separately. This is our calculation with [5] and [10]; your action count will differ.

## Worked example 1: visitor access with a host confirmation

This is the example from the videos, rebuilt with the documented limits.

**Situation:** Employees register external visitors with Microsoft Forms. Lab visits need a safety briefing and protective equipment. Many submissions lack the visit purpose, the date or the safety details.

**Flow outline:**

1. **Trigger:** a new Forms response (or a new row in a Dataverse "Visits" table).
2. **Prompt:** extract visitor name, company, host email, date, purpose and lab access. Return a list `Missing` of fields that are empty or vague. Treat "meeting" as a vague purpose.
3. **Condition:** if `Missing` is empty, go to step 6.
4. **Status:** set the visit row to "Waiting for host input".
5. **Request for information** to the host:
   - Title: "Visit VIS-[ID]: details needed before access"
   - Message: "Your visitor cannot get a badge until these fields are complete. Security reads your answer."
   - Inputs: `VisitDate` (Date), `VisitPurpose` (Text, single-select: Customer meeting, Audit, Maintenance, Interview, Other), `LabAccess` (Yes/No), `SafetyBriefingDone` (Yes/No, optional), `NeedsParking` (Yes/No).
6. **Condition:** if `LabAccess` is Yes and `SafetyBriefingDone` is not Yes, send a second RFI to the lab safety officer with one input, `BriefingScheduledOn` (Date).
7. **Write:** update the visit row, add the log entry and create the badge request.
8. **Notify:** send the host a Teams message with the badge status.

**Why it works:** the host is the one person who knows the answer, so the request has one assignee. The safety officer is only asked when it matters. Security never sees an incomplete record.

**What the video does not show:** the visitor is external, so the RFI cannot go to the visitor [1]. If the visitor must supply data, send them a form link instead and let the flow watch for the response.

## Worked example 2: invoice exceptions without a purchase order

**Situation:** An accounts payable mailbox receives 1,200 invoices a month. About 8% have no purchase order number. Today a clerk emails the requester, waits and retypes the answer.

**Flow outline:**

1. **Trigger:** a document arrives in the AP mailbox or library.
2. **Extraction:** AI document processing reads supplier, amount, date and PO number.
3. **Lookup:** find the requester from the supplier's last orders in Dataverse. Do not ask a person for what the system knows.
4. **Condition:** PO present and valid? Continue to posting.
5. **Request for information** to the requester only (not to the AP team list):
   - Inputs: `PONumber` (Text, optional), `CostCenter` (Text, single-select from the five most used cost centers plus "Other"), `GoodsReceived` (Yes/No), `Comment` (Text, optional).
6. **Validate:** look up the PO number. If it is still invalid, send a Teams message to the AP team queue with the run link.
7. **Hand over:** if the amount is above your approval threshold, start the approval from the next unit.

**Volume check:** about 96 RFIs a month (8% of 1,200). Even if all arrive in a burst, that is far below the connector's 50 create requests per flow per minute [2], because each run sends one request.

## Testing an RFI flow before go-live

Use this test plan. Each line has caught real problems in pilots.

- [ ] Answer every input with valid data and confirm the values in the next step.
- [ ] Leave optional inputs empty and confirm the flow handles nulls.
- [ ] Send to two assignees and answer from both. Confirm the second answer is ignored [1].
- [ ] Use an input name with a space in a copy of the flow to see the `{{ }}` issue, then fix the name [1].
- [ ] Assign a guest or external address and confirm what happens in your tenant [1].
- [ ] Let one request sit unanswered past your reminder threshold. Confirm the reminder and the escalation.
- [ ] Start the flow from the agent and confirm the agent gets its reply before the RFI step [8].
- [ ] Check the agent flow action count of one complete run in the admin center [3].

## Common mistakes

1. **Using RFI as an approval.** A Yes/No input named "Approve" gives you a boolean, not an approval record with history. Use an approval for decisions.
2. **Assigning a distribution list.** The fastest person answers, not the accountable one [1].
3. **Asking for everything again.** Ask only for missing fields. Pre-filled context goes in the message.
4. **No plan for silence.** Without reminders and a timeout path, runs wait unseen.
5. **Blocking the agent.** An agent-started flow that reaches RFI before **Respond to the agent** leaves the user with a failed conversation [8].
6. **Trying to reach external people.** It is not supported [1]. Use a form or portal.
7. **Ignoring preview.** The action is still labeled preview in the connector reference [2]. Retest after changes.

## Limits and licensing (as of December 2026)

- **Availability:** agent flows in Copilot Studio, standard harness [1]. The connector action is labeled preview [2].
- **Channel:** Outlook only; reviewers inside your tenant only [1].
- **Responses:** first response wins [1].
- **Inputs:** Text, Yes/No, Email, Number, Date; optional fields, placeholders, single-select and multi-select for text [1].
- **Throttling:** 50 create requests per flow per 60 seconds for the connector [2].
- **Timeout:** not documented for RFI; cloud flows time out pending steps after 30 days [7].
- **Licensing:** no Power Automate license needed for agent flows [4]. Runs consume Copilot Credits at 13 per 100 actions, with no charge for runs started by a Microsoft 365 Copilot licensed user through an agent [5].
- **Ownership:** agent flows "can't be copied, shared, have co-owners, or give run-only permissions in Copilot Studio" [4]. Plan a service owner and a solution for the flow.

## FAQ

### What is the request for information action in Copilot Studio?

It is an action in agent flows that pauses the run, sends a form by Outlook to the people you assign, and resumes with their answers as dynamic values [1]. It is part of the Human in the loop connector [2].

### Can I send a Copilot Studio RFI to Teams instead of Outlook?

Not as of December 2026. "All requests are currently sent via Outlook only" [1]. Send a Teams message before the RFI that points people to their mailbox, or use an approval if a Teams adaptive card is a must [9].

### Can external users or guests answer an RFI?

No. "Requests can't be sent to users outside of your tenant" [1]. Use a form or a Power Pages site for external input.

### What happens if several people get the same request?

The first submitted response is used. Later responses aren't processed [1]. Log who answered.

### How long does a request for information wait?

Microsoft does not document a timeout for the action [1]. Pending steps in Power Automate cloud flows time out after 30 days [7]. Build reminders and escalation, and test the limit in your tenant.

### Does an RFI need a Power Automate license?

No. Agent flows are billed in Copilot Studio based on use [4]. Each run's actions consume Copilot Credits unless a Microsoft 365 Copilot licensed user starts it through an agent [5].

### What is the difference between RFI and an approval?

An approval records a decision (approve, reject or custom outcomes) and can be answered in Outlook, Teams or the Power Automate action center [9]. An RFI collects typed values, such as dates and numbers, by Outlook only [1].

## Conclusion and next steps

The request for information action is small, but it changes how you design agent flows. Instead of guessing or failing on bad input, the flow asks the one person who knows and continues with typed, logged values. The limits are clear: Outlook only, inside your tenant, first answer wins, preview label, no documented timeout. Design for them from the start and RFI becomes a dependable control rather than a demo feature.

Next steps:

1. Pick one process where staff chase missing data by email today.
2. Build the flow with an extraction step, a condition and one RFI with no more than five inputs.
3. Add the status column, the log table and the daily reminder flow.
4. Run the test plan above, including the "nobody answers" case.
5. Continue with the next unit, [approvals with agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/), to add decisions on top of complete data.

All units are listed on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/). Related topics on m365.fm: [request for information action](https://www.m365.fm/entity/request-for-information-action/), [human in the loop](https://www.m365.fm/entity/human-in-the-loop/), [agent flows](https://www.m365.fm/entity/agent-flows/) and [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He writes about Copilot Studio, Power Platform and the governance that keeps automation trustworthy.

# Sources

All sources opened on December 4, 2026. (S) = opened and checked today. Dates are the "last updated" dates shown on the pages.

1. Request information from human review in agent flows (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information (S)
2. Human in the loop (connector reference). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/advancedapprovals/ (S)
3. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
4. Frequently asked questions about agent flows (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/flows-faqs (S)
5. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
6. Onuorah, D.: Introducing request for information in Copilot Studio agent flows (August 19, 2025). Microsoft Copilot Blog. https://www.microsoft.com/en-us/microsoft-copilot/blog/copilot-studio/introducing-request-for-information-in-copilot-studio-agent-flows/ (S)
7. Known issues and limits (training module "Approvals in Power Automate"). Microsoft Learn. https://learn.microsoft.com/en-us/learn/modules/approvals-power-automate/5-issues-limits (S)
8. Expense Claims Agent with Approvals (Human-in-the-Loop) (updated December 2, 2026). Microsoft Copilot Agents Labs. https://microsoft.github.io/mcs-labs/labs/human-in-the-loop (S)
9. Get started with approvals (last updated April 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/get-started-approvals (S)
10. Microsoft Copilot Studio licensing guidance (pay-as-you-go and capacity pack prices; no date shown). Microsoft. https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 15 "Request for information actions". Videos xCUlnlV97zE and 0waxvyHoD1o are two edits of the same 20-minute episode (same chapters); the text says so. Video claims kept: human firewall idea, "prompts interpret, RFIs verify", visitor access example, first responder wins. Video claim not confirmed by the documentation: every RFI submission leaves a "forensic" audit trail; the text explains how to build one.
- Boundary to unit 16: approvals are only compared and linked. Boundary to unit 17: cost kept to RFI-specific points. Boundary to unit 9: reminder and run-after handling only linked. Boundary to unit 10: Teams adaptive cards not built here.
- Preview status: the Learn page [1] no longer says preview; the connector reference [2] still labels "Request for information (preview)". The text treats it as preview. Recheck monthly.
- Inferences, marked in the text: the 30-day timeout for agent flows (documented only for cloud flows [7]); whether the action returns a responder identity (not documented, "check in your tenant"); the approvals connector known issues (sender, creator, UTC) applied to RFI because both actions share the connector [2].
- The 2-minute response window comes from a Microsoft lab [8], not from Learn. The course guide noted an unconfirmed "100-second window" from a video; this article uses the lab wording.
- The cost example and the 96-requests calculation are our numbers; $0.01 per credit from [10], opened today.
- Internal links verified in repo data: course page (3x), units 14, 16 (3x), 17, 9, 11, 7; entities request-for-information-action, human-in-the-loop, agent-flows, copilot-credits, mirko-peters (data/entities.json); blog power-automate-approvals-beyond-30-day-limit-patterns (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 15 section of `copilot-studio-guide.md`, the English video summaries of xCUlnlV97zE and 0waxvyHoD1o and the German transcript of 0waxvyHoD1o.
- Re-verified today: [1] path, inputs, first response, Outlook only, tenant only, braces issue, no timeout or licensing statement; [3] billing and enforcement; [5] 13 credits per 100 actions and licensed-user footnote. New today: [2] preview labels, throttling, known issues; [4] no Power Automate license, sharing limits, agent trigger requirements; [6] announcement date; [7] 30-day rule; [8] 2-minute response; [9] approval types and response channels; [10] pay-as-you-go price.
- Word count (`wc -w`, H1 to end of conclusion): 4,550. Parsed with `site_pillars.parse_file` (one H1, sources found).
- No exam codes, no em dashes, no YouTube links.
- Open: GA status of RFI; responder identity output; actual timeout for agent flows.

### Round A: fact check 2026-12-04

- Reopened all 10 sources (WebFetch). Confirmed: menu path, five input types, optional/placeholder/single- and multi-select, first response wins, Outlook only, no users outside the tenant, braces issue, no timeout and no responder output documented, standard harness note, no preview label on the page [1]; connector name, Standard tier, all regions, both actions labeled "(preview)", 50 create requests per 60 seconds, sender/creator/UTC/guest known issues [2]; triggers, Human in the loop group, capacity sentence, classic answer vs autonomous action, free test runs, admin path [3]; no Power Automate license, no sharing or co-owners, agent call requirements [4]; 13 credits per 100 actions, licensed-user and autonomous-run rules, enforcement [5]; preview announcement August 19, 2025 [6]; 30-day pending-step rule [7]; 2-minute response window [8]; approval types and response channels [9]; $0.01 per credit [10].
- Search for a GA announcement of RFI found none; preview treatment kept.
- Addition: the rate page names the per-call charge "Agent action" at 5 Copilot Credits [5].
- Word count (`wc -w`, H1 to end of conclusion): 4,562.

### Round B: critic/SEO/expert 2026-12-04

- SEO: meta title 57 and description 154 characters; keyword in H1, short answer and H2; FAQ 7 questions; course page 2x; previous (unit 14) and next (unit 16) links correct; entity and blog links present in repo data.
- Edit: clarified the cost paragraph (classic answer or agent action for the call itself, on top of flow actions).
- Expert pass: no wrong statements found; preview status, responder identity and agent flow timeout stay open.
- Word count (`wc -w`, H1 to end of conclusion): 4,578.
