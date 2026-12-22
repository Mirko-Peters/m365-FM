---
title: "AI Agents for IT Support in Microsoft 365: How to Start"
summary: "AI agents for IT support detect and fix known issues before users open a ticket. How to start in Microsoft 365 with Intune, Entra and Copilot Studio."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [autonomous-agent, it-service-management, copilot-studio, employee-self-service, intune, agent-365]
video: FfeoKyDLqBQ
video_title: "The Invisible Employee   Is Your Next Hire Actually an AI Agent"
video_date: 2026-10-20
keypoints:
  - "AI agents for IT support act on signals such as device state or sign-in risk instead of waiting for a user to open a ticket."
  - "The Employee Self-Service agent, generally available in Microsoft 365 Copilot, has an IT starter that can get and create ServiceNow ITSM tickets."
  - "Copilot Studio event triggers let an agent act without a user prompt, but they only use the agent maker's credentials for authentication."
  - "Intune Remediations are detection and remediation script packages that fix common device issues before users notice them."
  - "Microsoft recommends a narrow scope, least privilege, human approval for high-stakes actions and detailed logs for autonomous agents."
faq:
  - q: "Does the Employee Self-Service agent replace ServiceNow?"
    a: "No. Microsoft Learn lists ServiceNow as an integration: the agent can get and create IT tickets and use ServiceNow knowledge through a Copilot connector, and the custom engine version can hand off to Now Assist and Live Agent. Your ITSM tool stays the system of record."
  - q: "Do event triggers in Copilot Studio cost Copilot Credits?"
    a: "Yes. Each trigger payload is processed like a user message and counts toward Copilot Credit consumption. Agent flows called during the response consume credits at the standard rate, even for users with a Microsoft 365 Copilot license, and are blocked when the environment has no credits left."
  - q: "Which licenses do Intune Remediations need?"
    a: "Device users need Windows Enterprise E3 or E5 (included in Microsoft 365 F3, E3 or E5), Windows Education A3 or A5, or Windows Virtual Desktop Access per user. Devices must be Microsoft Entra joined or hybrid joined and enrolled in Intune or co-managed."
  - q: "Can users fix a risky sign-in without calling the help desk?"
    a: "Yes, if risk-based Conditional Access policies are configured. A user who passes MFA remediates sign-in risk, and a user who completes MFA plus a password change remediates user risk. Full ID Protection features need Microsoft Entra ID P2 or Microsoft Entra Suite."
  - q: "Can I use multistage approvals in agent flows in production?"
    a: "Multistage and AI approvals are documented as a Copilot Studio preview, and Microsoft says preview features aren't meant for production use. An approval with an AI stage also stalls when the environment doesn't have enough Copilot Credits. For production, keep a proven approval path and test multistage approvals separately."
---

AI agents for IT support in Microsoft 365 are agents that watch signals from Intune, Entra and your service desk and fix known issues within defined rules, often before a user opens a ticket. To start, pick one frequent issue, combine Microsoft's existing detection and repair tools, give the agent its own identity and keep humans for high-impact changes.

## What are AI agents for IT support?

An AI agent for IT support is a worker that reacts to conditions, not only to prompts. A chatbot waits for a user to describe a problem. An agent compares the current state with the desired state and takes an approved action.

Microsoft Learn describes autonomous agents in Copilot Studio as agents that "can act without waiting for a user prompt" and use "the instructions, tools, and safeguards you define." That is the shift from handling tickets to preventing them.

My rule of thumb: if a fix needs judgment or a sensitive conversation, it stays human. If the trigger is clear, the fix is reversible and success is measurable, it suits an agent.

## Which Microsoft 365 tools do IT support agents use?

An IT support agent needs a front door for users, event logic, repair tools and a control plane. Microsoft 365 provides each of them.

| Layer | Microsoft tool | What it does for support |
|---|---|---|
| Conversation front door | Employee Self-Service agent (IT starter) | Answers IT questions, gets and creates ServiceNow ITSM tickets, hands off to live agents |
| Event-driven logic | Copilot Studio autonomous agent with event triggers | Acts when something happens, such as a new SharePoint item or a recurrence schedule |
| Device repair | Intune Remediations | Detection script finds an issue, remediation script fixes it |
| Identity repair | Microsoft Entra ID Protection with risk-based Conditional Access | Users remediate risky sign-ins with MFA or a secure password change |
| Control plane | Microsoft Agent 365 | Registry, ownership, approval workflows, policy templates and activity records |

Microsoft announced general availability of the Employee Self-Service agent in Microsoft 365 Copilot in November 2025, with HR and IT starters that you deploy one at a time. There are two versions. The custom engine agent, built on Copilot Studio and provisioned in the Power Platform admin center, can use Microsoft Self-Help as an IT knowledge source. The newer declarative agents run inside Microsoft 365 Copilot, are published through Copilot Studio and roll out in waves, so check availability with your Microsoft account team.

Intune Remediations are the clearest example of preemptive support. Microsoft describes them as script packages that "detect and fix common support issues on a user's device before users even realize there's a problem." The remediation script only runs if the detection script exits with code 1. You find them under **Devices > Manage devices > Scripts and remediations**, with up to 200 script packages.

## Which IT support tasks should an agent handle first?

Start with tasks that are frequent, predictable and safe to undo. Put anything that changes privileges or affects many users behind a human approval.

| Task | Automate fully? | Why |
|---|---|---|
| Restart a stuck service or clear a cache on a device | Yes | Clear detection, low risk, easy to verify |
| Remediate a risky sign-in with MFA | Yes, through policy | Microsoft Entra ID Protection handles it when risk-based policies exist |
| Answer "how do I" questions from vetted articles | Yes | Knowledge-based, no system change |
| Create and categorize a ticket | Yes | Saves routing time, human still resolves |
| Change group membership or licenses | With approval | Affects access and cost |
| Change tenant-wide policies | No | Blast radius too large |

Choose one flow that hurts every week, such as access problems or device compliance handoffs.

## How do you set up your first AI agent for IT support?

Build one narrow flow end to end before you add a second. Microsoft's guidance favors small, incremental expansions of responsibility over broad autonomy at once.

1. **Define healthy and drifting.** Write down the desired state and the signal that shows drift, for example a failed detection script or a sign-in risk level.
2. **Record a baseline.** Count tickets, manual touches and time to resolution for this flow today.
3. **Pick the action layer.** Use Intune Remediations for device fixes, risk-based Conditional Access for identity risk, and a Copilot Studio agent for logic that spans systems. For the trigger setup, see [how to build an autonomous agent in Copilot Studio with event triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/).
4. **Set the stop points.** Decide which actions run automatically, which ask for approval and which stop and escalate.
5. **Test in a sandbox, then roll out in stages.** Watch every decision in the first weeks.
6. **Verify and log.** Each run checks the result and records what it saw, decided and changed.

Event triggers have a catch: they only use the agent maker's credentials, so users of a published agent might reach information or actions through the author's access. Use a dedicated service account for these connections, not a personal admin account.

## How do you govern an IT support agent?

Govern it like a new employee: identity, owner, scope, permissions and an end date. Otherwise an agent with broad permissions becomes a risk nobody can trace.

Microsoft Learn lists these guardrails for autonomous agents:

- **Least privilege:** limit permissions to what the agent needs for its job.
- **Hard limits:** enforce strict limits on the agent's actions instead of relying on instructions.
- **Human in the loop:** require approval before sensitive actions.
- **Logs:** keep detailed records of triggers, decisions and actions, and audit them.

Microsoft Agent 365 lists agents from Microsoft, partners and your own teams in a registry in the Microsoft 365 admin center. Entra controls what each agent can access, Purview keeps a record of agent activity and Defender watches for threats. Agent 365 is generally available for the Commercial segment on a per-user basis. For the identity side, read [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/), and for a full control list, the [autonomous agents governance checklist](https://www.m365.fm/community/u/mirko-p/blog/autonomous-agents-governance-microsoft-365-checklist/).

Plan rollback before the first autonomous action goes live: someone must be able to trace and undo every access change.

## How do you measure an IT support agent's success?

Measure resolved issues and saved time, not bot conversations. A drop in ticket volume alone proves little.

Microsoft's IT support agent scenario lists average ticket resolution time, customer satisfaction and usage rate among its KPIs. I add two of my own:

- **Autonomous resolution rate:** issues closed end to end without a human touch.
- **Rework:** time spent correcting wrong agent actions. If an agent saves ten minutes and causes eight minutes of cleanup, you moved friction instead of removing it.

Review both numbers monthly per flow and widen the agent's scope only when rework stays low.

## Sources

- [Autonomous agents guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/autonomous-agents)
- [Event triggers overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-triggers-about)
- [Multistage and AI approvals in agent flows (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals)
- [Employee Self-Service agent overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/employee-self-service/overview)
- [Introduction to Employee Self-Service declarative agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/employee-self-service/declarative-agent-overview)
- [General availability of the Employee Self-Service agent (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/announcing-general-availability-of-the-employee-self-service-agent-in-microsoft-/4469413)
- [Remediations in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/remediations)
- [Remediate risks and unblock users in ID Protection (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-remediate-unblock)
- [Overview of Microsoft Agent 365 (Microsoft Learn)](https://learn.microsoft.com/microsoft-agent-365/overview)
- [IT support agent scenario (Microsoft Adoption)](https://adoption.microsoft.com/scenario-library/information-technology/it-support-agent/)
