---
title: "AI Approvals vs Power Automate Approvals: Which to Use"
summary: "AI approvals vs Power Automate approvals: classic approval flows route every request to people, AI approvals pre-check it in an agent flow. When to use which."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [multistage-approvals, power-automate, agent-flows, copilot-studio, teams-approvals, copilot-credits]
video: 9H9xQX_pGQE
video_title: "AI Agent Flows: Automate Approvals in Microsoft Copilot Studio"
video_date: 2026-10-23
keypoints:
  - "Power Automate approvals use the Start and wait for an approval action, a standard connector, and send every request to people."
  - "AI approvals are AI stages inside the Run a multistage approval action, which Microsoft documents as available only in agent flows and in preview."
  - "An AI stage returns Approved or Rejected with a rationale, based on your written rules, documents and images."
  - "Classic approvals offer five types, including Sequential approval and Custom Responses. Manual stages in multistage approvals offer First to respond and Everyone must approve."
  - "Multistage approvals don't support ALM or sharing yet, and an AI stage stalls if the environment has no Copilot Credits."
  - "Microsoft says AI approvals weren't designed for decisions that affect health, safety, finances or legal status."
faq:
  - q: "Can I add an AI stage to an existing Power Automate cloud flow?"
    a: "No. Microsoft Learn states that multistage approvals are available exclusively in agent flows. Agent flows are built and managed in Copilot Studio, so the approval has to live in an agent flow rather than in your existing cloud flow."
  - q: "Do AI approvals replace the Approvals app in Teams?"
    a: "No. Approvers of the manual stages still respond in the Approvals app in Microsoft Teams, in Outlook or in the Power Automate portal. Completed multistage approvals also appear in the Approvals history in Power Automate, including the AI decision and rationale."
  - q: "Can I move a multistage approval from dev to production with a solution?"
    a: "Not today. Learn says ALM isn't supported for advanced approvals, so after you import a flow you need to recreate the multistage approval. Sharing isn't supported either. Plan the rebuild into every deployment until Microsoft lifts that limitation."
  - q: "Does the AI stage get better with every approval?"
    a: "No. Microsoft's FAQ says AI approvals don't adapt from each approval and only change behavior when you update the prompt. Treat the instructions like code: change them on purpose, test them with sample data, and keep a copy of the previous version."
  - q: "What happens when the AI can't decide?"
    a: "Microsoft's FAQ lists analysis failures, when the AI can't confidently apply the rules, among the issues you might see. Design for it: send requests without a clear AI decision to a manual stage instead of ending the process."
---

AI approvals vs Power Automate approvals comes down to who looks at a request first. A classic Power Automate approval flow sends every request to people. An AI approval adds an AI stage that checks the request against written rules and returns Approved or Rejected with a rationale, then hands the rest to managers. AI approvals exist only in Copilot Studio agent flows and are still in preview.

The short answer: keep Power Automate approvals when every request needs human judgment, the decision is high-stakes, or you deploy and share flows through solutions. Use AI approvals when most requests can be decided by clear, written rules and only exceptions need a person.

The video behind this article walks through an expense claim built as an AI-first approval. Here the question is narrower: should you rebuild your approvals this way, or keep the flow you already have?

## What is the difference between AI approvals and Power Automate approvals?

A Power Automate approval is a human decision step. An AI approval is an automated decision step that can sit in front of human steps.

Classic approvals use the approvals connector in a cloud flow, most often the **Start and wait for an approval** action. Microsoft lists it as a **standard connector**, so any license that grants Power Automate and standard connectors is enough to build approval flows. Approval data is saved in Dataverse.

AI approvals are **AI stages** inside the **Run a multistage approval** action from the **Human review** connector. Microsoft's FAQ defines them as decision steps that use Azure OpenAI models, or models you bring from Azure AI Foundry, to evaluate requests against your business rules. A multistage approval combines AI stages, manual stages for people and conditions between them.

| Criterion | Power Automate approval | AI approval (multistage) |
|---|---|---|
| Where it runs | Cloud flow in Power Automate | Agent flow in Copilot Studio only |
| First reviewer | A person | An AI stage, if you add one |
| Approval types | Everyone must approve, First to respond, two Custom Responses types, Sequential approval | Manual stages: First to respond or Everyone must approve |
| Branching | Conditions after the approval action | Conditions between stages: approve, reject, skip or reroute |
| Reads documents | No automatic check | AI stage reads text, documents and images (files as base64) |
| Billing | Power Automate license, standard connector | Copilot Studio consumption, Copilot Credits |
| Status | Generally available | Preview |
| ALM and sharing | Solutions and sharing work | Not supported yet |

## When are classic Power Automate approvals the better choice?

When every request needs a human decision anyway, or when you need solution-based deployment today. Classic approvals are mature, covered by licenses you likely already have and easy to move between environments.

Pick classic approvals if:

- The decision depends on judgment you can't write as a measurable rule.
- You need custom response options, for example "Approve", "Approve with changes" and "Reject".
- You deploy through solutions from dev to test to production.
- Several makers must co-own or share the flow. Learn says agent flows can't be copied, shared, have co-owners or give run-only permissions in Copilot Studio.

Watch the run duration. Microsoft's limits page says a cloud flow run lasts at most 30 days, including pending approvals, and pending steps time out after that. Long serial chains need a different design; see [patterns for Power Automate approvals beyond the 30-day limit](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/). For the basics of the Teams app and approval types, read [Teams Approvals and Power Automate approval workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-approvals-and-power-automate-approval-workflows/).

## When should you use AI approvals in Copilot Studio?

When most requests can be judged by clear rules and only exceptions need a person. Expense claims under a limit, purchase requests inside a category, or forms that must match an attached document are typical cases.

The pattern from the video: the AI stage checks amount, category, date and the receipt. A manual stage sends approved claims to the submitter's manager. A condition adds an admin stage above a threshold. People only see what the rules can't settle.

Three Learn facts decide whether this works for you:

1. **Agent flows only.** Multistage approvals can't be added to a cloud flow. If you're unsure which flow type to standardize on, see [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/).
2. **Copilot Credits required.** Without credits assigned to the environment, an approval with an AI stage stalls.
3. **No same approver twice.** You can't assign the same approver to different stages; Learn says this makes the flow fail.

My rule of thumb: if you can't write the approval rule as a number, a date window or a list of allowed values, it isn't ready for an AI stage.

## What do AI approvals cost compared to classic approvals?

Classic approvals run on your Power Automate, Office 365 or Dynamics 365 entitlement. Agent flows don't need a Power Automate license; Learn says they are billed in Copilot Studio based on consumption.

Microsoft's billing page lists agent flow actions at 13 Copilot Credits per 100 actions. AI tools that run inside an agent flow, such as prompts, are metered separately. Test runs that you start in the flow designer don't consume capacity for agent flow actions. Agent flow runs started by an autonomous agent, for example after an event trigger, consume [Copilot Credits](https://www.m365.fm/entity/copilot-credits/) even if your users have Microsoft 365 Copilot licenses.

My recommendation: estimate credits per request before rollout. A high-volume approval with a document check on every item is where AI approvals cost real money.

## What are the risks of letting AI approve requests?

Wrong decisions and unclear accountability. Microsoft's FAQ says AI approvals can make mistakes because of ambiguous inputs, complex edge cases or poorly scanned documents, and that outputs aren't always 100% accurate.

Microsoft also says the system wasn't designed for decisions that affect health, safety, finances or legal status, such as insurance claims or loan approvals. It recommends routing critical or ambiguous cases to manual stages. AI approvals don't learn from past decisions; behavior only changes when you edit the prompt.

The audit trail is better than with email chains. Approvers can open **Approvals > History** in Power Automate and see the AI decision and rationale, and the prompt builder activity page shows each run's input and output as JSON.

## Should you migrate existing approval flows?

Not by default. Migrate a flow when its humans mostly rubber-stamp requests that a written rule could decide. Keep it when every request needs judgment, when you depend on solutions and sharing, or when the decision is high-stakes.

My recommendation: start with one high-volume, low-risk process, let the AI stage reject only clear rule violations, and send everything else to a person. Read more about the building blocks on the [multistage approvals](https://www.m365.fm/entity/multistage-approvals/) page.

## Sources

- [Multistage and AI approvals in agent flows (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals)
- [FAQ for AI approvals (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/faqs-ai-approvals)
- [Get started with approvals in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/get-started-approvals)
- [Limits of automated, scheduled, and instant flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Agent flows FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-faqs)
- [Billing rates and management (Microsoft Learn)](https://learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management)
