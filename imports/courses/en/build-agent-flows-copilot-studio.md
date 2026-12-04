# SEO metadata

| Field | Value |
|---|---|
| Meta title | Build Agent Flows in Copilot Studio: Developer Guide (52 characters) |
| Meta description | Build Copilot Studio agent flows like a developer: the agent contract, 100-second rule, RFI and multistage approvals, Dataverse queries and ALM. (144 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/` |
| Main keyword | build agent flows Copilot Studio |
| Search intent | How-to for developers: "I need to build an agent flow that an agent calls, that pauses for human input or approval, and that I can test, query and deploy like code. What are the rules and the traps?" Audience: pro developers and solution architects who already know Power Automate and solutions |
| Secondary keywords | When an agent calls the flow, Respond to the agent timeout, agent flow asynchronous response, agent flow express mode, Human in the loop connector, RequestForInformation, StartAndWaitForAnApprovalProcess, multistage approval ALM, flowrun modernflowtype, pac solution create-settings |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4549 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "build agent flows Copilot Studio request for information approval tutorial developer". The first page is Microsoft Learn (the request for information page in several locales, the multistage approvals page, "Build an agent flow with natural language", two training modules on agent flows), the Microsoft Copilot Blog post that introduced request for information, and the Copilot Agents Labs "human in the loop" lab.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: request for information, multistage approvals | 1,200 to 2,000 each | exact designer paths, input types, known limits | one feature per page; no end-to-end flow; nothing on timing or ALM consequences |
| Learn: create an agent flow as a tool, asynchronous response, express mode | 600 to 1,200 each | the response limits | the 100-second and two-minute figures sit on different pages; no design pattern |
| Training modules and labs | 1,500 to 3,000 | click-by-click exercise | maker view; no Dataverse queries, no deployment settings, no connector operation IDs |
| Copilot Blog announcement | 800 | scenario framing | 2025 state, no limits |

**Gaps this article fills:** No single page treats the agent flow as a contract between an agent and code. This article adds the timing rules in one table (100 seconds, two minutes, 30 days, express mode caps), a "respond early, review later" pattern for human review that can take days, the Human in the loop connector operation IDs and throttling, Dataverse Web API queries that separate agent flows from cloud flows through `modernflowtype`, and an ALM checklist with `pac solution create-settings` and the multistage approval rebuild step. The maker view of request for information and approvals belongs to the sister course and is not repeated here. Billing details are unit 16.

---

# Build Agent Flows in Copilot Studio: A Developer's Guide to Contracts, Human Review and ALM

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** To build an agent flow that an agent can call, create it in Copilot Studio with the **When an agent calls the flow** trigger and a **Respond to the agent** action, keep it in a solution, publish it and add it to the agent as a tool [2][5]. The flow must answer the agent within 100 seconds, so anything that waits for a person, such as a request for information or a multistage approval, belongs after the response or in a separate flow [2][6][7]. Agent flows are Dataverse workflow records, so you can query them and their runs with the Web API and ship them with `pac solution` [9][10][11][15].

> **Key takeaways**
> - The contract is the trigger inputs plus the **Respond to the agent** outputs. The flow must respond within 100 seconds; work after the response can run up to the 30-day run limit [2][13].
> - **Asynchronous response** lets a long flow call back to the agent after two minutes, but only on new infrastructure and with full callback support in Teams only [3].
> - Express mode (preview) speeds up short flows but caps them at two minutes, 100 actions per run and 64 KB per action response [4].
> - Request for information and multistage approvals are the two actions of the **Human in the loop** connector: `RequestForInformation` and `StartAndWaitForAnApprovalProcess`, both in preview [8].
> - Multistage approvals don't survive ALM: after import you must recreate the approval [7].
> - In Dataverse, `modernflowtype = 1` (CopilotStudioFlow) separates agent flows from Power Automate flows in the `workflow` and `flowrun` tables [10][11].

> **About this unit:** This is unit 15 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Copilot Studio environment strategy and governance](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/). This unit is about building agent flows that pause for people. The next unit explains [how agent flows are billed](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/).

## What the three videos show, and what to read with a developer's eye

The first video argues that AI flows fail on unverified input and presents the request for information (RFI) action as a "human firewall": the flow pauses, a person fills in required fields in Outlook, and the flow resumes with clean data. It combines an AI prompt that checks the logic with an RFI that confirms the facts. The second and third videos build the same expense approval twice: an AI stage with precise instructions, manager routing with the Office 365 Users connector, an extra admin stage for claims of 150 or more, receipt validation and a trigger fix so the file exists before the AI reads it.

The ideas hold. Three points need an update or a developer's caveat as of December 2026:

- Both human review actions are still labeled preview in the connector reference [8], and the multistage approval page says preview features "aren't meant for production use" [7].
- The videos build the approval inside a flow that an agent calls. An approval can wait for days, but the flow must respond to the agent within 100 seconds [2]. You need to respond first and wait later. This article shows how.
- The videos end with "versioning and publishing". They don't show what happens when you move the flow to test or production: the multistage approval has to be recreated after import [7].

## Agent flows in Copilot Studio from the code side

An agent flow is a flow that you build in Copilot Studio and that runs on Copilot Studio capacity instead of a Power Automate license [1][5]. You start it from the **Workflows** page with **More create options** > **Agent flows**, or from an agent with **Tools** > **Add tool** > **Agent flow** [1][2]. Triggers can be manual, scheduled, event based or an agent call [1].

For a developer, four facts matter more than the designer:

1. **It is a solution flow.** To add a flow to an agent, it "must be a solution flow" with the **When an agent calls the flow** trigger and the **Respond to the agent** action [5]. Solutions give you drafts, versioning, export and import [1].
2. **It is a row in the `workflow` table.** Cloud flows are stored with `category` 5 (Modern Flow) and a `clientdata` column that holds the JSON definition and connection references [9]. The `workflow` table also has a `modernflowtype` choice with three values: 0 PowerAutomateFlow, 1 CopilotStudioFlow, 2 M365CopilotAgentFlow [10].
3. **It can't be shared like a cloud flow.** Agent flows "can't be copied, shared, have co-owners, or give run-only permissions in Copilot Studio" [5]. Ownership and support therefore follow the solution and the environment, not a person.
4. **It can't call desktop flows** at this time [5].

A Power Automate cloud flow can become an agent flow, but only one way. You change the plan to Copilot Studio in the flow editor; the flow must be in a solution, the environment needs Copilot Studio capacity, and the change can't be undone [1].

## Design the contract between agent and flow

Treat the agent flow like an API. The trigger inputs are the request schema. The **Respond to the agent** outputs are the response schema. The agent's orchestrator decides when to call the tool, so names and descriptions must be clear enough for a model to pick the right inputs.

### The timing rules in one table

The limits sit on four different pages. Here they are together, as of December 2026:

| Mode | Response limit | How long the run can continue | Requirements and caveats |
|---|---|---|---|
| Synchronous (default) | Respond within **100 seconds** [2] | Up to 30 days after the response [2][13] | **Asynchronous response** must be off when you add the flow as a tool [2] |
| Asynchronous response | Can exceed two minutes; the flow calls back when it finishes [3] | Until it finishes | New infrastructure only; callbacks fully supported in Teams, not supported in Microsoft Copilot or telephony channels [3] |
| No Respond action | The agent continues right after the flow starts [3] | Up to 30 days [13] | The agent gets no result back |
| Express mode (preview) | Whole flow must finish in **two minutes** [4] | Two minutes | Max 100 actions per run, 100 loop items or iterations, 1,024 characters per variable, 64 KB per action response; no Delay or webhook actions [4] |

The Learn pages use two numbers: "the 100-second action limit" on the page about flows as tools [2], and a "two-minute limit" on the asynchronous response and express mode pages [3][4]. Design for 100 seconds. If your flow sits between the two, you will see timeouts in production that you never saw in testing.

The 30-day run duration counts from the start of the run and includes pending steps like approvals; after 30 days, pending steps time out [13]. An approval that nobody answers ends there.

### Pattern: respond early, review later

Human review never fits into 100 seconds. Use this structure instead:

1. Trigger: **When an agent calls the flow** with typed inputs.
2. Validate inputs and write a request row to Dataverse (status `Submitted`).
3. **Respond to the agent** with a reference number and a short message.
4. After the response: request for information, multistage approval, update the row, notify the user.

The agent can tell the user "Your claim EXP-1042 was submitted. You'll get a Teams message when it's decided." A second, small agent flow can then answer "What is the status of EXP-1042?" by reading the Dataverse row. That flow is fast, cheap and easy to test.

Keep the response shape stable. This is our own convention, not a Microsoft schema:

```json
{
  "status": "submitted",
  "referenceId": "EXP-1042",
  "message": "Your claim was submitted for review.",
  "nextCheckHint": "Ask me for the status of EXP-1042."
}
```

In the designer, these become four text outputs of **Respond to the agent**. The agent then has a predictable answer for every path, including errors (`status` = `rejected_input`, with a message that says which field is wrong).

### Input rules that save debugging time

- Use simple types and short, unambiguous names: `amount`, `currency`, `receiptFileId`. Avoid spaces. The RFI page notes that outputs can show up wrapped in `{{ }}` when input names contain spaces [6], and the same habit avoids awkward expressions elsewhere.
- Pass IDs, not files, when you can. A Dataverse row ID or SharePoint item ID is small; a base64 file in a tool call is not.
- Validate everything before you write. The agent fills inputs from a conversation, so expect empty strings, wrong number formats and dates in local formats.
- Decide which identity runs each connector. In authenticated agents, flows can use the user's credentials ("Provided by run-only user") when called from a plan or a topic [2]. Flows in customer-managed key environments can't yet do that and need fixed connections [2].

## The Human in the loop connector for developers

Both human review actions come from one Microsoft connector, **Human in the loop**. It is in the standard class and available in Copilot Studio [8]. In the designer you find them under **Insert a new action** > **Human review** [6][7].

| Action | Operation ID | Key parameters | Returns |
|---|---|---|---|
| Request for information (preview) | `RequestForInformation` | `title` (string, required), `message` (string, required, Outlook only), `assignedTo` (email, required) [8] | `response` object; each input becomes dynamic content named after the input [6][8] |
| Run a multistage approval (preview) | `StartAndWaitForAnApprovalProcess` | `approvalProcessId` (string, required), `WebhookApprovalProcessCreationInput` (dynamic) [8] | Dynamic; the AI stage outputs decision and rationale as JSON [7][8] |

Details that matter when you write expressions and test cases:

- `assignedTo` accepts email addresses, UPNs or Microsoft Entra user IDs, separated by semicolons, and you can mix them [8]. Prefer object IDs from Entra when you resolve a manager in code, because they don't change when someone's email address changes.
- For RFI, "the first person to respond is used"; later responses aren't processed [6].
- RFI requests go through Outlook only, and they can't go to users outside your tenant [6].
- RFI input types are Text (also as single or multi-select dropdown), Yes/No, Email, Number and Date. Each can be optional and have placeholder text [6].
- Throttling: 50 approval create requests and 500 other approval requests per flow per 60 seconds [8]. A bulk backfill that starts hundreds of approvals in a loop will hit this.
- Approval timestamps are always UTC [8]. Convert before you show a date to a user.
- For basic approvals, the valid responses are "Approve" and "Reject", and they are case sensitive [8]. Compare with `equals()` on the exact string, or normalize with `toLower()` on both sides.

### Multistage approval rules that break flows

The multistage approval page lists rules you only discover at run time if you don't read them first [7]:

- Don't assign the same approver to more than one stage. It "causes the flow to fail."
- An approver from a different environment can make the approval fail. Add that user to the environment.
- AI stage inputs are `String`, `Number` and `Boolean`. You can't use tokens or variables directly; you map flow values to the inputs on the action card after saving.
- Files for the AI stage must be base64 encoded. File attachments aren't supported otherwise.
- The AI stage needs Copilot Credits in the environment. Without them, the approval "stalls and doesn't proceed."
- Defaults: approve goes to the next stage, reject ends the process, no clear decision goes to the next stage. Conditions between stages can only use an input on the left side.

The page also recommends "more powerful models for approval decisions", for example GPT-o3 over GPT-4.1 [7]. An "Analysis failed" result usually means the instructions are contradictory or incomplete [7].

## Worked example: an expense claim flow an agent can call

This is the scenario from the videos, rebuilt with the developer rules above. Values and names are examples.

**Goal:** An HR agent takes an expense claim in chat. Claims go through an AI check and the manager. Claims of 150 or more also need an admin. If the receipt total doesn't match, a person in finance confirms the corrected amount.

### Before you start

- A Dataverse environment (not Dataverse for Teams) [2] with Copilot Credits or pay-as-you-go billing assigned. Without capacity, new agent flow runs are blocked [17].
- A solution with your own publisher, for example prefix `hr` [18].
- Connection references for Dataverse, Office 365 Users and Office 365 Outlook or Teams.
- An environment variable `hr_AdminApprover` that holds the admin's Entra object ID, so test and production can differ.
- A Dataverse table `hr_expenseclaim` with an alternate key on `hr_reference`.

### Flow 1: Submit expense claim (called by the agent)

1. In the agent, open **Tools** > **Add tool** > **Agent flow** [2]. Rename the flow `HR - Submit expense claim` so it is easy to find in the solution.
2. On **When an agent calls the flow**, add inputs: `employeeEmail` (text), `amount` (number), `currency` (text), `expenseDate` (text, ISO date), `description` (text), `receiptFileId` (text).
3. Add a **Condition** that checks `amount` greater than 0 and `receiptFileId` not empty. On false, respond with `status` = `rejected_input` and a clear message.
4. Add **Dataverse: Add a new row** to `hr_expenseclaim` with status `Submitted` and a reference built with `concat('EXP-', formatDateTime(utcNow(), 'yyMMddHHmmss'))`.
5. Add **Respond to the agent** with `status`, `referenceId`, `message`. Check that **Asynchronous response** is off [2].
6. After the response, set the flag `hr_receiptuploaded` to Yes once the receipt is attached to the row. Make it the last write. Don't put the review here. A separate review flow, started by that flag, is easier to test and to restart. It is billed on its own, even for Microsoft 365 Copilot users; unit 16 weighs that trade-off.
7. Publish, then add the published flow to the agent as a tool [2]. Write a tool description that says when to call it ("when an employee wants to submit an expense claim with a receipt") and when not to.

### Flow 2: Review expense claim (runs after the response)

Trigger this flow with the Dataverse trigger **When a row is added, modified or deleted** on `hr_expenseclaim`, change type **Modified**, select column `hr_receiptuploaded`, and a row filter such as `hr_receiptuploaded eq true and statuscode eq <Submitted>`. The videos call out a related trap: the trigger fired before the receipt file existed. A trigger on row creation has the same problem, because the row exists before the file does. The flag that the submit flow sets last fixes it.

1. Download the receipt (for a Dataverse file column, **Download a file or an image**) and convert it with `base64()` if the action doesn't return base64 already. The approval's AI stage requires base64 file contents [7].
2. Check the receipt before the approval starts: a prompt action that extracts the receipt total and date as JSON, and a **Condition** that compares them with `amount` and `expenseDate`. The multistage approval runs its stages inside one action, so you can't insert a request for information between them.
3. On a mismatch, add a **Request for information** assigned to a finance user, with inputs `confirmedAmount` (Number) and `note` (Text) [6]. Use `confirmedAmount` from here on.
4. **Office 365 Users: Get manager (V2)** for `employeeEmail`. Use the returned `id` as the approver.
5. **Run a multistage approval** with three stages, with `amount` mapped as an approval input so the stage condition can use it [7]:
   - **AI check**: instructions that test the claim against the expense policy and return Approve only when every rule is met.
   - **Manager**: manual stage, "First to respond", assigned to the manager ID.
   - **Admin**: manual stage, assigned to `hr_AdminApprover`, reached through a condition `amount` greater than or equal to 150.
6. Parse the outcome, update `hr_expenseclaim` (status, decision, rationale, approver, decided on), and send a Teams message to the employee.
7. Wrap steps 1 to 6 in a **Scope** named `Try`, and add a second scope `Catch` that runs after `Try` failed or timed out, sets status `Error` and posts the run URL to a support channel.

A few lines of instructions for the AI stage are enough when they are precise. Write them like a unit test: inputs, rule, expected output, and what to do when information is missing ("If the receipt is not readable, return Reject with the rationale 'receipt unreadable'.").

### Test it in layers

1. Test flow 1 from the agent's test chat. These runs don't consume capacity [1][17]. Check every response path, including `rejected_input`.
2. Test the AI stage with the **Test** button and sample receipts that should pass, fail and be unreadable [7].
3. Run flow 2 with a test row and approvers who are members of the environment [7].
4. Time flow 1 under load. If it gets close to 100 seconds, move more work behind the response.

## Query agent flows and runs with the Dataverse Web API

Because agent flows live in Dataverse, you can inventory them without clicking through the Flows page. The queries below use documented columns; the filters are ours.

List all agent flows in an environment with their state:

```http
GET [Organization URI]/api/data/v9.2/workflows?$select=name,workflowid,statecode,modernflowtype,modifiedon&$filter=category eq 5 and modernflowtype eq 1
```

`category eq 5` limits results to modern flows [9]. `modernflowtype eq 1` keeps the Copilot Studio flows [10]. Use `modernflowtype eq 0` to find the classic Power Automate flows in the same environment, which helps when you plan conversions.

Read the definition of one flow:

```http
GET [Organization URI]/api/data/v9.2/workflows(<workflowid>)?$select=name,clientdata
```

`clientdata` is a string-encoded JSON with the definition and its connection references [9]. Parse it in a build step to check naming rules, find hardcoded email addresses or list the connectors a flow uses.

For run history, solution flows can store runs in the `flowrun` elastic table [12]. Each row has `starttime`, `endtime`, `duration` (milliseconds), `status`, `triggertype`, `errorcode`, `errormessage`, and for agent flows the Copilot Studio `conversationid` [11]. The `flowrun` table also has `modernflowtype` [11]:

```http
GET [Organization URI]/api/data/v9.2/flowruns?$select=name,starttime,duration,status,errorcode,conversationid&$filter=modernflowtype eq 1 and status eq 'Failed'&$orderby=starttime desc&$top=50
```

`status` holds Success, Failed or Cancelled [12]. Retention defaults to 28 days, set through `FlowRunTimeToLiveInSeconds` on the organization table or in the admin center (28, 14, 7 days or disabled) [12]. If runs are missing, check the `flowevent` table for `FlowRunIngestion` events such as `TtlSettingEqual0` [12]. Microsoft's run history page talks about cloud flows; whether every agent flow run lands in `flowrun` in your environment is something to verify with one test run before you build a report on it.

The `conversationid` column is the useful bridge: it links a failed run to the conversation in the agent's transcripts, so support can see what the user asked when the flow broke.

## ALM: from dev to production

Agent flows move in solutions like other components [1]. Copilot Studio's own solution guidance adds that you should use **Add required objects** so the solution contains all dependencies, and that unmanaged solutions are the default [16].

### A pipeline that works

1. Keep the agent, both flows, the table, connection references and environment variables in one solution.
2. Export from dev with `pac solution export --name HRExpense --path ./out/HRExpense.zip --managed` [15].
3. Generate a deployment settings file once: `pac solution create-settings --solution-zip ./out/HRExpense.zip --settings-file ./deploy/test.json` [14][15].
4. Fill in `ConnectionId` for each connection reference and the `Value` for each environment variable in the target environment, and commit one settings file per stage [14].
5. Import with `pac solution import --path ./out/HRExpense.zip --settings-file ./deploy/test.json` [15].

The settings file has this shape [14]:

```json
{
  "EnvironmentVariables": [
    { "SchemaName": "hr_AdminApprover", "Value": "" }
  ],
  "ConnectionReferences": [
    {
      "LogicalName": "hr_sharedcommondataserviceforapps_1",
      "ConnectionId": "",
      "ConnectorId": "/providers/Microsoft.PowerApps/apis/shared_commondataserviceforapps"
    }
  ]
}
```

Unit 12 shows the same steps in [Azure DevOps with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

### The multistage approval gap

Here is the step most teams miss. The multistage approval page says ALM isn't supported: "importing a flow with an advanced approval requires recreating the multistage approval" [7]. Sharing has the same limit [7]. In practice that means:

- Keep the approval stages, instructions, inputs and conditions in a text file in your repository, so you can recreate them exactly.
- Add a manual post-deployment step: open the flow in the target environment, recreate the approval, map the inputs, save, test with a known claim.
- Put a check in your release notes: "multistage approval recreated and tested in TEST / PROD".
- Consider isolating the approval in its own small flow so the rebuild touches as little as possible.

Request for information has no such warning on its page [6], but test it after every import anyway, because both actions are preview [8].

## Error handling and observability

Agent flows use the same designer patterns as cloud flows. What changes is who waits for the result: an agent in a conversation.

- **Scopes with run after.** Wrap risky steps in a `Try` scope and add a `Catch` scope that runs on failure, timeout or skip. In the agent-facing flow, the `Catch` scope must still reach **Respond to the agent**, or the agent gets nothing.
- **Fail fast.** Set short timeouts on HTTP and connector actions in the agent-facing flow. One slow call can push the run over 100 seconds.
- **Idempotency.** The orchestrator or a user can call the tool twice. Use the alternate key on `hr_reference` and an upsert, or check for an open claim with the same receipt before you create a new one.
- **Correlation.** Write the run name (`workflow()?['run']?['name']`) and, where available, the conversation ID to your Dataverse row. Then a single query joins business data, `flowrun` rows and transcripts.
- **Capacity.** When an environment runs out of Copilot Credits, new agent flow runs are blocked, runs in progress finish and authors see a warning in the designer [17]. Monitoring capacity is part of operations, not only finance. Unit 16 shows how to read the numbers with code.

## Common mistakes

1. **Approval inside the 100-second window.** The agent times out, the user retries, and you get two approvals. Respond first.
2. **Asynchronous response on, then adding the flow as a tool.** The tool page requires it off [2]. Use async only where the channel supports callbacks [3].
3. **Express mode on a flow with a Delay or webhook action.** You get errors when saving [4].
4. **Same approver in two stages.** The flow fails [7].
5. **Approvers who aren't in the environment.** The approval can fail [7].
6. **Input names with spaces.** RFI outputs may appear in `{{ }}` [6].
7. **Comparing "approve" in lower case.** Responses are case sensitive [8].
8. **Deploying a multistage approval without a rebuild step.** It doesn't come across [7].
9. **No Copilot Credits in the target environment.** The AI stage stalls and new runs are blocked [7][17].
10. **Using a person as the only owner.** Agent flows can't have co-owners [5]; deploy through solutions and service accounts for connections.

## Limits and licensing (as of December 2026)

| Topic | Fact |
|---|---|
| Response to the agent | Within 100 seconds; two minutes on the async and express pages [2][3][4] |
| Run duration | 30 days, including pending approvals [13] |
| Express mode | Preview; two minutes, 100 actions per run, 64 KB per action response [4] |
| Human in the loop actions | Both preview; Outlook only for RFI; tenant users only [6][8] |
| Approval throttling | 50 create and 500 other requests per flow per 60 seconds [8] |
| ALM | Multistage approvals must be recreated after import [7] |
| Desktop flows | Can't be called from agent flows [5] |
| Run history | `flowrun` retention 28 days by default [12] |
| Billing | Copilot Studio capacity, not a Power Automate license; 13 Copilot Credits per 100 agent flow actions; test runs free [5][17] |

The billing rules have more edges than this table shows, including the Microsoft 365 Copilot user exemption and the trigger billing. They are the topic of the next unit, [agent flow licensing](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/).

## FAQ

### How do I build an agent flow in Copilot Studio that an agent can call?

Open the agent, go to **Tools** > **Add tool** > **Agent flow**. The designer starts with **When an agent calls the flow** and **Respond to the agent**. Add inputs, actions and outputs, publish, then add the published flow as a tool [2].

### What is the timeout for Respond to the agent?

The flow must respond within 100 seconds when it is used as a tool [2]. The asynchronous response and express mode pages mention a two-minute limit [3][4]. Plan for 100 seconds and put slow work after the response.

### Can an agent flow wait for an approval?

Yes, but not before it responds. Put the approval after **Respond to the agent**. The run can continue up to the 30-day limit; after that, pending steps time out [2][13].

### Why is my multistage approval missing after I import the solution?

ALM isn't supported for multistage approvals. You must recreate the approval in the target environment after import [7].

### How do I find agent flows with the Dataverse Web API?

Query `workflows` with `category eq 5 and modernflowtype eq 1`. Value 1 is CopilotStudioFlow [9][10].

### Can I use request for information with external users?

No. Requests can't be sent to users outside your tenant, and they go through Outlook only [6].

### Can I share an agent flow or add a co-owner?

No. Agent flows can't be copied, shared, have co-owners or get run-only permissions in Copilot Studio [5]. Manage them through solutions.

## Conclusion and next steps

An agent flow is easy to click together and easy to get wrong in production. Treat it as an API: a typed request, a stable response, a hard 100-second budget, and slow human work after the response. Use the Human in the loop connector with its real limits in mind, and plan a rebuild step for multistage approvals in every deployment.

Next steps:

1. List your agent flows with the `modernflowtype eq 1` query and check which ones wait for people before they respond.
2. Move every approval and RFI behind **Respond to the agent**, and add a status lookup flow.
3. Create deployment settings files with `pac solution create-settings` for each stage.
4. Write down the approval stages in your repository and add the rebuild step to your release checklist.

Related units in this course: [Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) for the queries behind this unit, [Copilot in Power Automate](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/) for expressions, and [MCP and custom connectors](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/) when the flow needs an API that has no connector yet. The full course is at **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**. For background, see the m365.fm entries on [agent flows](https://www.m365.fm/entity/agent-flows/), [multistage approvals](https://www.m365.fm/entity/multistage-approvals/), [human in the loop](https://www.m365.fm/entity/human-in-the-loop/), [connection references](https://www.m365.fm/entity/connection-references/) and the [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/), and the blog post on [moving Copilot Studio agents between environments](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-alm-move-agents-between-environments-step-by-step/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. Dates are the "last updated" dates shown on the page. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date` where it has one. Copilot Studio pages were opened with WebFetch.

1. Agent flows overview (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
2. Create an agent flow as a tool (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow-create (S)
3. Asynchronous response support for agent flows (last updated October 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-asynchronous-response (S)
4. Speed up agent flow execution with express mode (preview) (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-flow-express-mode (S)
5. Frequently asked questions about agent flows (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs (S)
6. Request information from human review in agent flows (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-request-for-information (S)
7. Multistage and AI approvals in agent flows (preview) (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals (S)
8. Human in the loop (connector reference; no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/advancedapprovals/ (S)
9. Work with cloud flows using code (ms.date October 29, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/manage-flows-with-code (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/manage-flows-with-code.md)
10. Process (Workflow) table/entity reference (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/reference/entities/workflow (S, GitHub: MicrosoftDocs/powerapps-docs/main/powerapps-docs/developer/data-platform/reference/entities/workflow.md)
11. Flow Run (flowrun) table/entity reference (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/data-platform/reference/entities/flowrun (S, GitHub: MicrosoftDocs/powerapps-docs/main/powerapps-docs/developer/data-platform/reference/entities/flowrun.md)
12. Manage cloud flow run history in Dataverse (ms.date May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/dataverse/cloud-flow-run-metadata (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/dataverse/cloud-flow-run-metadata.md)
13. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/limits-and-config.md)
14. Pre-populate connection references and environment variables for automated deployments (ms.date August 20, 2021). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/conn-ref-env-variables-build-tools (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/alm/conn-ref-env-variables-build-tools.md)
15. Microsoft Power Platform CLI solution command group (no date shown). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/developer/cli/reference/solution.md)
16. Export and import agents using solutions (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-solutions-import-export (S)
17. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
18. Overview of solution-aware flows (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/overview-solution-flows (S, GitHub: MicrosoftDocs/power-automate-docs/main/articles/overview-solution-flows.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 15 "Building agent flows". Videos: xCUlnlV97zE "Copilot Studio RFI Action: Human Validation for AI Flows", 79Uf3D_6VRw "AI Approval Workflow in Microsoft Copilot Studio", 9H9xQX_pGQE "Automate Approvals with AI Agent Flows in Copilot Studio" (English summaries and German transcripts reviewed).
- Video flags: the videos present RFI and multistage approvals without the preview label [7][8]; they build the approval in an agent-called flow without addressing the 100-second response limit [2]; they show publishing but not the ALM rebuild of multistage approvals [7]. The 150 threshold and the 300/305 receipt example are video scenarios, reused only as the example threshold.
- Conflict in Microsoft sources: [2] says 100 seconds, [3] and [4] say two minutes. The article tells readers to design for 100 seconds and names both.
- Not from a source (our guidance): the response JSON convention, the respond-early pattern, the Try/Catch scope layout, the trigger flag `hr_receiptuploaded`, the Web API filters combining documented columns, and the common mistakes list. The `category eq 5 and modernflowtype eq 1` filter is our reading of [9][10] and wasn't run against a live environment; the article says to verify `flowrun` coverage for agent flows with a test run.
- Boundaries: maker overview of RFI, approvals and agent flows vs Power Automate belong to the sister course (not linked, not live). Billing details are unit 16; environment strategy unit 14; pipelines unit 12; MCP unit 17.
- Volatile: preview status of both Human in the loop actions and express mode, response limits, async channel support, ALM limitation for multistage approvals. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [18], all opened today (Copilot Studio pages and the connector reference via WebFetch, the rest via raw.githubusercontent.com/MicrosoftDocs).
- Internal links checked: course page (About box and conclusion), units 14 and 16 (prev/next), units 4, 11, 12, 17 (slug list). Entities agent-flows, multistage-approvals, human-in-the-loop, connection-references, power-platform-cli, mirko-peters (data/entities.json). Blog post copilot-studio-alm-move-agents-between-environments-step-by-step (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4463.

### Round A: fact check 2026-12-04

- Re-opened [2] and [3] live: [2] (updated November 10, 2026) says "Respond to the agent within the 100-second action limit" and requires **Asynchronous response** off; [3] (updated October 17, 2026) speaks of "the previous two-minute limit", new infrastructure only, callbacks fully supported in Teams, not in Microsoft Copilot or telephony. Article statements match; quote tightened.
- Re-opened [10], [11], [12] as GitHub sources: `modernflowtype` 0/1/2 on both `workflow` and `flowrun`, `flowrun.status` is a string (Success, Failed, Cancelled), `conversationid` described as "Copilot Studio Conversation id", 28-day default retention.
- Open: the `modernflowtype eq 1` filters remain untested against a live environment; whether all agent flow runs land in `flowrun` is still not stated by Microsoft (text already says verify with a test run).

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; meta title 52 and description 144 characters; keyword added to one H2; 7 FAQs; course page linked twice; prev (unit 14) and next (unit 16) links match the slug list.
- Expert fixes in the worked example: flow 2 used "When a row is added" but filtered on a flag set later, so it would never fire; now "When a row is added, modified or deleted" with change type Modified on `hr_receiptuploaded`. The request for information was placed between stages of one multistage approval action, which isn't possible; the receipt check and RFI now run before the approval. Added the billing trade-off of the separate review flow (consistent with unit 16).
- Word count (`wc -w`, H1 to end of conclusion): 4549.
