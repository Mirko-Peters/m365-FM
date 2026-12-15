---
title: "Block Indirect Prompt Injection: Logic Apps + Prompt Shields"
summary: "Block indirect prompt injection: scan emails, files and form fields with the Prompt Shields API in a Logic Apps workflow before an agent or model reads them."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [prompt-injection, azure-ai-content-safety, azure-logic-apps, ai-guardrails, microsoft-sentinel]
video: viUa5Zoebnk
video_title: "Is Your Copilot Safe   Stop Prompt Injections with Azure Logic Apps"
video_date: 2026-10-20
keypoints:
  - "Indirect prompt injection hides instructions in content a model retrieves later, such as an email, a file or a form field, instead of in the user's own prompt."
  - "The Prompt Shields API checks one userPrompt and up to five documents and returns attackDetected as true or false for each."
  - "Called through the Content Safety API, Prompt Shields only detect. The API does not block or route content, so the calling workflow decides what happens next."
  - "The Prompt Shields API accepts a prompt of up to 10K characters and up to five documents with a total of 10K characters."
  - "The built-in HTTP action in Azure Logic Apps can authenticate with the logic app's system-assigned managed identity."
  - "Microsoft advises not to send your system prompt to Prompt Shields, because it causes false positives."
faq:
  - q: "Can I put a Logic App directly in front of Microsoft 365 Copilot's own retrieval?"
    a: "Not as an inline proxy. Microsoft 365 Copilot retrieves Graph content itself. The Logic Apps pattern fits the points where content enters your process, such as a form, a shared mailbox or an upload library, and your own agents or flows that call a model."
  - q: "Which Logic Apps plan should I use for a Prompt Shields gate?"
    a: "Consumption is pay-per-execution and a good fit for a pilot or bursty traffic. Standard runs on a hosting plan with a pricing tier and can hold several stateful and stateless workflows in one resource. Measure your real trigger counts before you choose."
  - q: "What happens if a document is longer than the Prompt Shields limit?"
    a: "The API accepts up to five documents with 10K characters in total per call. Split longer content into chunks and call the API several times, then treat the item as an attack if any chunk returns attackDetected true."
  - q: "Do I need API keys in the workflow?"
    a: "No. Microsoft Entra ID is supported for the Content Safety API, and the Logic Apps HTTP action can use the system-assigned identity. Grant that identity the Cognitive Services Users role on the Content Safety resource and set the Audience value exactly as Entra ID expects."
  - q: "Do Prompt Shields work for German or other non-English content?"
    a: "They are multilingual, but Microsoft says the models are primarily trained and evaluated on English. Test with real attack samples and normal business content in every language your workflow handles before you turn on blocking."
---

To block indirect prompt injection, scan every piece of untrusted content with the Prompt Shields API before a model or Copilot agent reads it, and let an Azure Logic Apps workflow allow, quarantine or block the item based on the result. Prompt Shields detect the attack. The workflow enforces the decision. This works at your own intake points, flows and agents, not inside Microsoft 365 Copilot's own retrieval from Microsoft Graph.

## What is indirect prompt injection?

Indirect prompt injection is an attack where instructions are hidden in content that a model retrieves later, not typed by the user. Microsoft calls this a **document attack**: injected instructions in files, emails, web pages or tool results.

The attacker plants text in a place the model can reach. Weeks later a user asks a harmless question, retrieval pulls the poisoned item into context, and the model treats it as an instruction. System prompts and delimiters cannot stop this, because they only ask the model to behave, and user training does not help against text the user never sees. None of them enforces anything at runtime.

Prompt Shields, part of Azure AI Content Safety, cover both forms:

| | User prompt attack | Document attack |
|---|---|---|
| Where it sits | The user's own input | Third-party content: files, emails, web pages, tool results |
| API field | `userPrompt` | `documents` (array of strings) |
| Typical goal | Change or bypass system rules | Manipulate content, gather information, fraud, malware, access to systems |
| Result field | `userPromptAnalysis.attackDetected` | `documentsAnalysis[n].attackDetected` |

If you configure guardrails in Microsoft Foundry instead of calling the API, see [Foundry guardrails with Prompt Shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/). There, document attack detection is off by default.

## How do you call Prompt Shields from Logic Apps?

You call it with the built-in HTTP action as a `POST` to `<endpoint>/contentsafety/text:shieldPrompt?api-version=2024-09-01`. The body has two required fields:

```json
{
  "userPrompt": "Summarize the attached supplier email",
  "documents": ["<plain text of the email body>"]
}
```

The response returns one Boolean for the prompt and one per document:

```json
{
  "userPromptAnalysis": { "attackDetected": false },
  "documentsAnalysis": [{ "attackDetected": true }]
}
```

Know the input limits before you design the flow. The prompt can have up to 10K characters, and you can send up to five documents with a total of 10K characters. Long files need chunking and several calls.

### How should the workflow authenticate?

Use a managed identity instead of a key. Microsoft Entra ID is supported for the Content Safety API, and the Logic Apps HTTP action can use the logic app's system-assigned identity. Standard logic apps enable that identity by default. In Consumption logic apps you switch it on manually.

Grant the identity the **Cognitive Services Users** role on the Content Safety resource. In the HTTP action, set the **Audience** parameter. Microsoft Learn warns that the value must exactly match what Entra ID expects, otherwise you get a 400 or 401 error.

### Which content should go into userPrompt and which into documents?

Put only the untrusted user input into `userPrompt` and all third-party content into `documents`. Microsoft says not to send your system prompt to Prompt Shields, because that causes false positives. My rule of thumb: every email body, file chunk, form field, connector payload and tool argument is untrusted until it has been scored.

## How do you build the workflow that blocks indirect prompt injection?

The workflow normalizes the input, inspects it in two passes, scores the risk and then branches. A scored decision keeps the business running. A pure yes/no filter often blocks too much.

1. **Trigger:** a form submission, a message in a shared mailbox or a file upload that later feeds a Copilot agent or model call.
2. **Add metadata:** who sent it, from which app and source, and what the next step would do.
3. **Separate trust zones:** keep the user prompt, retrieved documents and tool parameters in separate fields, so you can tell where a risky instruction came from.
4. **Normalize:** strip markup, decode URL encoding and Base64, flatten nested JSON. Without this step detection gets noisy.
5. **Fast pattern pass:** Compose steps or expressions set flags for known override phrases such as "ignore all previous instructions". Flag, don't block.
6. **Prompt Shields pass:** send the user input as `userPrompt` and the content chunks as `documents` in one call, so each part gets its own result.
7. **Score and branch:** combine pattern flags, the Prompt Shields result, source reputation and the sensitivity of the next action.
8. **Log:** write the decision path to an audit trail, and raise an incident in Microsoft Sentinel for blocked items.

| Score | Action | Example |
|---|---|---|
| Low | Allow | Pattern hit only, internal source, read-only summary |
| Medium | Sanitize or quarantine for review | Pattern hit on content from an external sender |
| High | Require human approval | Any flag on a step that sends mail or changes data |
| Critical | Block and alert | Prompt Shields `attackDetected: true` on a document |

Microsoft states clearly that the Content Safety API does not block or route content. Your application decides what to do with the result, and in this pattern that application is the Logic App.

## What can this pattern not block?

Prompt Shields detect injected instructions, not harmful, wrong or off-policy content, and they do not verify where content came from. A result of no attack does not mean the input is safe. They are also mainly trained and evaluated on English.

The bigger limit is placement. My assessment: you cannot insert a Logic App into Microsoft 365 Copilot's own retrieval from Microsoft Graph. The gate works where content enters your process and in your own flows and agents, for example a [Copilot Studio agent with guarded tool actions](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-guardrails-tool-actions/). For Microsoft 365 Copilot itself, reducing what it can reach with permissions and sensitivity labels stays the main lever.

## How do you start without hurting adoption?

Start with one high-value path, one trigger and one scoring model, for example an upload library that feeds an agent with tool access. Let the pattern pass over-flag at first and let Prompt Shields and source reputation reduce the noise.

My recommendation: run the first weeks in flag-only mode, review every flagged item, then switch the critical branch to blocking. Too many false positives push users toward unmanaged tools. Store only the fields that explain each decision, not full document copies, or the audit trail becomes a privacy risk of its own.

On cost, Consumption is pay-per-execution and fits a pilot. Standard uses a hosting plan with a pricing tier and makes sense once volume is steady. If your SOC already runs Sentinel, note that Sentinel playbooks are built on Logic Apps too, so both teams work in the same tooling. New to the service? Start with [what Azure Logic Apps is](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-logic-apps-first-workflow/) and the [prompt injection entity page](https://www.m365.fm/entity/prompt-injection/).

## Sources

- https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection
- https://learn.microsoft.com/en-us/azure/ai-services/content-safety/quickstart-jailbreak
- https://learn.microsoft.com/en-us/azure/ai-services/content-safety/overview
- https://learn.microsoft.com/en-us/azure/ai-services/content-safety/region-availability
- https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview
- https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity
- https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks
