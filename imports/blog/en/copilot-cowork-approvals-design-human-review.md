---
title: "Copilot Cowork Approvals: How to Design Human Review Gates"
summary: "Copilot Cowork approvals ask a user to confirm sensitive actions, but they don't replace business approval. How to design review gates, stops and recovery."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-cowork, copilot-governance, purview, audit-logs, mcp, agent-skill]
video: wDvRLp4_fhc
video_title: "The Architect Move   Why Managers are Failing the Copilot Coworker Transition"
video_date: 2026-10-20
keypoints:
  - "Copilot Cowork asks for permission before sensitive actions such as sending an email or posting a message in Teams."
  - "Microsoft's guidance states that a confirmation prompt isn't a substitute for business approval. Mandatory approvals belong in the target workflow."
  - "Microsoft recommends mapping every action that changes data or sends a message to five steps: propose, confirm, execute, record and recover."
  - "Always allow and other don't-ask-again choices apply only to the current conversation and can be revoked in the Permissions section of the side panel."
  - "An MCP tool without annotations is treated as destructive and requires confirmation; Microsoft tools follow built-in policy regardless of annotations."
  - "Admins can block a plugin for new conversations, but conversations that are already active continue until they end."
faq:
  - q: "Can I turn off approval prompts in Copilot Cowork for the whole tenant?"
    a: "Microsoft documents the user-side choices (approve once, approve and don't ask again for similar actions, Approve All) and says don't-ask-again choices apply only to the current conversation. I found no documented tenant switch that removes approvals for sensitive actions. Control what Cowork can do through spending policies, plugin deployment and source permissions instead."
  - q: "Do scheduled Cowork tasks still ask for approval?"
    a: "Scheduled and event-driven tasks can run unattended with pre-authorized actions. When you set up an event-driven task, you choose which actions it may take without asking. Those actions then run automatically each time the task fires, while other actions wait for approval. In GCC, scheduled tasks still require explicit approval for every action."
  - q: "Where do I see what a user already approved in Cowork?"
    a: "In the Permissions section of the Cowork side panel, which lists actions approved with a don't-ask-again choice. Reviewers who need proof of the outcome should use the Purview audit activity together with the history in the target system, because Microsoft notes an activity log alone might not prove completion."
  - q: "What should happen if Cowork sends a wrong message?"
    a: "Follow a recovery procedure you agreed on before the pilot: who is notified, who corrects the target system and how new actions are stopped. Microsoft points out that correcting a sent message doesn't reverse its disclosure, which is why message-sending actions deserve the strictest gate."
---

Copilot Cowork approvals are runtime confirmations: before a sensitive action such as sending an email or posting in Teams, Cowork shows what it plans to do and waits for the user. They are not business approval. To design human review properly, decide per action who may authorize it, where that check is enforced, and how a wrong result is detected and reversed.

That is the "architect" idea from the video: managers stop checking every output by hand and design where the machine stops and a person takes over.

## How do Copilot Cowork approvals work?

Cowork pauses before a sensitive action and shows an approval card with the exact action. The choices documented in [Use Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork):

- **Action button** (for example **Send**, **Post** or **Create**): allows the action this one time.
- **More options**: approves and skips the prompt for similar actions for the rest of the conversation. For email and Teams messages you can narrow it to one recipient, one domain's recipients, or **Always allow** the action in that conversation.
- **Approve All**: releases all pending approvals, for example **Approve All (3)**.
- **Cancel**: Cowork skips the action and continues with the rest of the request.
- **Show parameters**: the technical details of the action.

For edits to existing Office files in OneDrive or SharePoint, you choose **Approve once** or **Always allow**. Approved OneNote edits change the notebook directly, not a draft. Every don't-ask-again choice is limited to the current conversation and can be revoked under **Permissions** in the side panel.

## Why isn't a Cowork approval the same as business approval?

Because the person clicking **Send** may not be allowed to decide. Microsoft's guidance [Design approvals and recovery for Copilot Cowork](https://learn.microsoft.com/en-us/copilot/cowork/guidance/design-approvals-recovery) says it directly: "A confirmation prompt isn't a substitute for business approval."

In Microsoft's example, an analyst confirming a supplier update doesn't establish committee approval. If individual approval is mandatory, enforce it in the target workflow or defer the action. Microsoft adds: "Don't rely on training alone."

The same page separates four control layers. The owner column is my assignment, not Microsoft's:

| Layer | What it decides | Who owns it (my view) |
|---|---|---|
| Tenant policies | Whether a user can use Cowork and which plugins are available (spending policies, deployment) | IT admin |
| Identity | Which account a connector uses; users complete connector sign-in themselves | User, integration owner |
| Data permissions | What that identity can read or change in the source system | System and data owners |
| Approvals | Who may authorize an outcome (business policy) and whether the user allows a single action (runtime) | Process owner, business approver |

My rule of thumb: a control that only lives in skill instructions or a training slide isn't a control. Microsoft notes that skill instructions don't replace permission enforcement.

## How do you design a Copilot Cowork approval gate?

Map each action that changes data or sends a message to five steps: **propose, confirm, execute, record, recover**. Plan each action separately: a record update can succeed while its notification fails.

1. **Propose.** The card shows the exact target, the change, the reason and the evidence. For messages: recipients, content and attachments. If the interface can't show the details a reviewer needs, keep execution in the business application.
2. **Confirm.** Identify who can authorize the outcome and match the confirmation to that authority. In my view, runtime confirmation fits a draft the user owns; a payment change needs the finance system's approval path.
3. **Execute.** Only the authorized operation runs. Test with denied or revoked access. The workflow should report the limitation, not look for broader credentials.
4. **Record.** Verify the result in the target system. Check that reviewers can retrieve the Purview audit activity and the target-system history.
5. **Recover.** Name who can reverse or correct the effect, and how users report problems. "Correcting a sent message doesn't reverse its disclosure."

Which gate fits which action (my recommendation):

| Action type | Example | Gate I'd use |
|---|---|---|
| Draft only | Prepare a status report in Word | Runtime confirmation, human review before sharing |
| Internal message | Post a summary in the team channel | Runtime confirmation, recipient-scoped "Only to" at most |
| External message | Email a customer or supplier | Approve once per message, no Approve All during the pilot |
| Record change | Update a supplier record | Business approval enforced in the target system |
| Irreversible or regulated | Payments, legal filings | Keep outside Cowork, or limit to preparation and review |

## How do you test that confirmations really appear?

Test each action in your tenant. Don't assume a prompt will appear. For custom MCP tools, annotations guide confirmation together with Cowork policy:

- `readOnlyHint: false` requires confirmation.
- `destructiveHint: true` requires confirmation.
- No annotations: the tool is treated as destructive and requires confirmation.

Microsoft tools follow built-in policy regardless of annotations, and not every write produces a fresh prompt. Microsoft's test sequence: trigger the action and inspect the proposal, cancel it and confirm nothing changed, approve an authorized test and verify the result, test session choices and revocation, then repeat with insufficient permissions. If a required confirmation or authorization can't be verified, don't release the action; keep the workflow at preparation and review.

## How do approvals work for scheduled and triggered tasks?

When you set up an event-driven task, you choose which actions it may take without asking. Those run every time the task fires, and other actions wait for approval. Every task runs with the permissions of the user who created it, and Cowork applies rate limits so a task can't fire too often.

Test repeated triggers and changed permissions, name an owner and a stop condition, and require a fresh business decision where policy demands one. In GCC, every scheduled action still needs explicit approval.

## What is the stop and recovery plan?

A recovery procedure answers how a wrong or partial action is detected, who is notified, who corrects the target system, what can be reversed and how new actions are stopped. The documented stop control: an admin can **block a plugin for new conversations**. Active conversations continue until they end, so agree on extra stops in the source systems.

After a timeout, check the target before retrying. If only some steps completed, report which succeeded and send uncertain results for review. Don't repeat the whole sequence or claim full success.

Microsoft's [pilot guidance](https://learn.microsoft.com/en-us/copilot/cowork/guidance/pilot-decide-operate) tracks "approvals and controls" and "safety or data incidents" on the scorecard, with zero incidents as the target. My recommendation: count every prompt users canceled or edited. That number shows where your gate design is wrong.

Related reading: [What is Copilot Cowork](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/) for prerequisites and licensing, [Copilot not saving time](https://www.m365.fm/community/u/mirko-p/blog/copilot-not-saving-time-review-overhead/) when review work eats the time Copilot saves, [Copilot privacy controls](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/) for labels and audit, and the [Copilot Cowork entity page](https://www.m365.fm/entity/copilot-cowork/).

## Sources

- [Design approvals and recovery for Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/guidance/design-approvals-recovery)
- [Use Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/use-cowork)
- [Pilot, decide, and operate a Copilot Cowork workflow (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/guidance/pilot-decide-operate)
- [Plan and implement business processes with Copilot Cowork (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/cowork/guidance/)
- [Take control of Microsoft Copilot Cowork actions before they run (preview) (Microsoft Support)](https://support.microsoft.com/en-us/Microsoft-365-Copilot/cowork-take-control-actions)
