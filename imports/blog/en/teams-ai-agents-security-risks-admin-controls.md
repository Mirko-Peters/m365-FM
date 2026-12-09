---
title: "Teams AI Agents Security: Risks and Admin Controls"
summary: "Teams AI agents security depends on three things you control: what an agent remembers, which permissions it holds and which tools it can call."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [ai-agent, teams, teams-admin-center, least-privilege, microsoft-purview-audit, dlp]
video: HXS9sGRD154
video_title: "Microsoft Teams AI Agents: Productivity or Security Risk?"
video_date: 2026-10-26
keypoints:
  - "An AI agent in Teams becomes a security risk when its permissions, memory or tools reach further than the task it was approved for."
  - "Blocking a Copilot Studio or Agent Builder agent in the Microsoft 365 admin center also affects its availability in Teams and Outlook."
  - "After unified app management, changes to agent availability in the Teams admin center sync to the Microsoft 365 admin center and the other way around."
  - "Copilot Studio agent makers can configure tools to use the user's credentials by default, so the agent acts with the caller's permissions."
  - "Microsoft Purview audit records for Copilot interactions include the AgentId, AgentName and the resources accessed to build the answer."
  - "Microsoft's Cloud Adoption Framework says an agent's risk is determined by its autonomy level and the impact of an incorrect action."
faq:
  - q: "Can a Teams user add any agent they like?"
    a: "Only if the admin settings allow it. In the Microsoft 365 admin center you decide whether agents from Microsoft, external publishers and your organization are available, and for whom. Custom uploads in Teams depend on the Upload custom apps setting in Teams setup policies."
  - q: "Does blocking an agent revoke its connections to other services?"
    a: "Not necessarily. Microsoft states that agent approval or blocking doesn't necessarily grant or revoke connected-service permissions or credentials. Remove connections and app consents separately when you retire an agent."
  - q: "Are third-party agents in Teams covered by Microsoft's data agreements?"
    a: "No. Microsoft's admin guide says data processed by non-Microsoft services isn't subject to Microsoft agreements. Review the publisher's terms and the permissions the agent requests before you make it available."
  - q: "Can Purview DLP stop an agent from using labeled files?"
    a: "A Purview DLP policy for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location can stop Copilot from using the content of files and emails with chosen sensitivity labels in responses, although the items can still appear in citations. The Learn article doesn't say how this applies to each agent type, so test it with your own agents before relying on it."
  - q: "What happens to a deleted agent?"
    a: "A soft-deleted agent is unavailable to its maker and users, but its properties are kept for 30 days and it can be restored. After that it is permanently deleted. Delete, restore and permanent-delete events are recorded in the audit log."
---

Teams AI agents security comes down to three controls: what an agent remembers, which permissions it holds and which tools it can call. Agents in Microsoft Teams are a productivity gain when those three are scoped to the task. They become a security risk when an agent inherits broad access, keeps sensitive context and acts without a human checkpoint.

An agent doesn't share your intent. It follows its instructions, permissions and tools literally, and it hands back confident output without showing its reasoning. Economists call this the [principal-agent problem](https://www.m365.fm/entity/principal-agent-problem/): the agent holds the information, you hold the accountability. The controls below are how admins narrow that gap.

## Are AI agents in Microsoft Teams a security risk?

They are a risk in proportion to what they can reach and do. Microsoft's Cloud Adoption Framework states that "autonomy level and impact of incorrect action factors determine an agent's risk."

A declarative agent that answers questions from a SharePoint site with the user's own permissions has a small blast radius. A custom engine agent that, according to Microsoft, can trigger actions "even without direct user input" and writes to finance records has a large one. Treat them differently.

Third-party agents add a contract risk. Microsoft's admin guide says data processed by non-Microsoft services isn't subject to Microsoft agreements, so review the publisher's terms and requested permissions before you make such an agent available.

## What makes an AI agent in Teams risky?

Three building blocks: memory, entitlements (permissions) and tools. Each one adds value and each one adds a failure mode.

| Building block | What it means | Risk if too broad | Control to apply |
|---|---|---|---|
| Memory | Context the agent keeps across turns or runs | Sensitive data or bad instructions persist | Limit stored state, define retention, keep secrets out of instructions |
| Entitlements | Permissions and credentials the agent acts with | Agent reaches data the user shouldn't see | Least privilege, user credentials for tools, scoped availability |
| Tools | Connectors, actions, APIs and flows it can call | Agent sends, changes or deletes data | Data policies for connectors, human approval on writes |

My rule of thumb: an agent should never hold more access than the person who asked it to do the job. Microsoft puts it this way: agent permissions "should reflect the actions the agent is authorized to perform, not the maximum access its platform supports."

## How do admins control which agents users can use in Teams?

Through the Microsoft 365 admin center and the Teams admin center, which now share one set of settings.

- **Microsoft 365 admin center:** under **Agents** > **All agents** you see the agent inventory, review requests, deploy, block and delete agents. Under **Copilot** > **Settings** > **Data access** > **Agents** you choose **All users**, **No users** or **Specific users/groups**.
- **Teams admin center:** under **Teams apps** > **Manage apps** you manage agents and apps. After a tenant moves to unified app management, changes in either admin center sync automatically. Only a Global admin can give consent for that move.
- **Uploads:** custom agent packages in Teams depend on **Upload custom apps** in **Teams apps** > **Setup policies**.

Blocking matters more than many admins expect. Microsoft states that blocking an agent built with Agent Builder or Copilot Studio affects its availability in Copilot and in host products such as Outlook and Teams. Blocking a SharePoint or Foundry agent only affects Copilot Chat.

Copilot Studio agents that makers publish to the organization through the Microsoft Teams and Microsoft Copilot channel arrive as requested agents, and an admin must approve them before they appear in the organizational catalog. See [why a shared agent may not show up for colleagues](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-shared-but-colleagues-cannot-add-it/) for the settings that interact here.

## How do you limit what a Teams agent can access?

Scope the identity and the tools, not just the instructions. An instruction like "never share this externally" is not a permission boundary.

- **Use the caller's credentials.** In Copilot Studio, makers can configure tools to use the user's credentials by default, so the agent can't read what the user can't.
- **Govern connectors.** Data policies in the Power Platform admin center control authentication, knowledge sources, actions, connectors, HTTP requests, publication to channels and triggers.
- **Protect labeled content.** A Purview DLP policy for the Microsoft Copilot, Copilot Chat, and Copilot Cowork location can stop Copilot from using the content of files and emails with chosen sensitivity labels in responses. Microsoft's article doesn't cover individual agent types, so test it with your agents.
- **Give agents their own identity** where the platform supports it. The [Agent 365 and Entra Agent ID guide](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) explains the registry and identity model.

For agents built in Copilot Studio, [prompt injection and data leakage controls](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/) are the next layer.

## How do you see what an agent actually did?

Use the Microsoft Purview audit log. If auditing is enabled for your tenant, Copilot and AI application interactions are logged without extra setup.

Each record identifies the user, time and location of the interaction. It also references the files, sites and other resources accessed to build the response, with the ID of their sensitivity label. Agent interactions carry an **AgentId** and **AgentName**. Copilot Studio and Foundry applications are included in Audit (Standard). The record holds message IDs, not necessarily the full prompt text, so don't plan investigations on that assumption.

Logs are your reconstruction tool. They answer what data was touched and when, which is exactly the information an agent won't volunteer.

## Where should a human approve before an agent acts?

Anywhere an incorrect action is expensive or hard to undo: payments, changes to HR or finance records, and external communication with regulated data. Microsoft's guidance states that an agent making consequential business decisions "might require additional oversight and human approval."

In Copilot Studio agent flows, multistage approvals (preview) can enforce that step. Microsoft advises human approval stages for financial, legal, personnel and compliance-critical decisions.

My recommendation: tier agents before you scale them.

| Tier | Example | Oversight |
|---|---|---|
| Low | Answers questions from one site with user permissions | Inventory entry, owner, periodic review |
| Medium | Posts summaries or creates tasks in Teams or Planner | Scoped connectors, audit review, test cases |
| High | Sends external email, changes records, moves money | Human approval per action, dedicated identity, red team test |

## What should you do first?

Start with three steps:

1. **Inventory.** Open **Agents** > **All agents** and give every agent an accountable owner and a risk tier. Microsoft's guidance says each inventory entry should identify both.
2. **Set thresholds.** Decide which actions stop for human approval, and enforce that in the flow, not in the prompt.
3. **Test one critical agent** with odd inputs, ambiguous requests and attempts to reach data it shouldn't see. Document what breaks.

When you retire an agent, blocking it isn't enough. Microsoft states that blocking doesn't necessarily revoke connected-service permissions or credentials, so remove connections and app consents separately.

Agents don't remove accountability. They move it to whoever approved their access, and the controls above make that approval visible.

## Sources

- [Agent registry in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-registry)
- [Governance and lifecycle actions for agents](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-actions)
- [Agents admin guide for Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/copilot/agent-essentials/m365-agents-admin-guide)
- [Unified agent and app management in Teams admin center and Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoftteams/uam-tac-mac)
- [Copilot Studio security and governance](https://learn.microsoft.com/microsoft-copilot-studio/security-and-governance)
- [Learn about DLP for Microsoft 365 Copilot and Copilot Chat](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about)
- [Audit logs for Copilot and AI applications](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Governance and security for AI agents across the organization](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/governance-security-across-organization)
- [Multistage approvals in agent flows](https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals)
