---
title: "AI Agent Ownership: Owner, Sponsor and Steward Roles With RACI"
summary: "AI agent ownership splits into a business sponsor, a technical owner and an AI steward. What each role can do in Microsoft Entra, plus a RACI table to copy."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [ai-stewardship, agent-sponsor, agent-id, raci-matrix, ai-governance, responsible-ai]
video: adFQ55auQjE
video_title: "AI Stewardship in Microsoft   How to Build Responsible AI Governance and Human Ownership for Copilot"
video_date: 2026-12-05
keypoints:
  - "In Microsoft Entra Agent ID, the sponsor is accountable for an agent's business purpose and lifecycle. The owner handles technical administration."
  - "Entra requires a sponsor when an agent identity or blueprint is created. Owners are optional, so a technical contact can be missing without any error."
  - "Sponsors can disable or soft-delete an agent identity, but only owners and administrators can re-enable or restore it."
  - "Owners must be users or service principals. Sponsors can be users or supported groups, which helps when people change jobs."
  - "Copilot Studio adds the agent owner as a sponsor of the Entra Agent ID, not as an owner."
  - "AI steward is not a Microsoft Entra role. It is an organizational role that runs intake, reviews and escalation across all agents."
faq:
  - q: "Can the same person be owner and sponsor of an AI agent?"
    a: "Microsoft's page on owners, sponsors and managers does not prohibit it, but the model is meant to separate technical administration from business accountability. My recommendation: accept one person in both roles for low-risk team agents only. For agents that write data or reach sensitive content, name two people."
  - q: "Is the agent owner in the Microsoft 365 admin center the same as the owner in Entra?"
    a: "No. The owner in the Microsoft 365 admin center is the person who can edit and delete the agent itself. The owner in Entra administers the agent identity or blueprint. For Copilot Studio agents, the agent owner is added to the Entra Agent ID as a sponsor with limited permissions."
  - q: "Can a Microsoft 365 group be the sponsor of an agent?"
    a: "Yes. Microsoft Learn lists Microsoft 365 groups and dynamic membership groups as supported sponsors for agent identities. Role-assignable groups and security groups with assigned membership are not supported. All members of the group get sponsor rights, so keep the group small and name one contact person in your agent register."
  - q: "Which license do the sponsor workflows need?"
    a: "For the agent sponsor tasks in Lifecycle Workflows, Microsoft Learn lists Microsoft 365 E7, or Microsoft Agent 365 combined with at least Microsoft Entra P1 or Microsoft 365 E3. The RACI itself needs no license. A small organization can start with a list and a calendar reminder."
  - q: "Does a small company need a dedicated AI steward?"
    a: "No. One person can combine the steward role with other duties, such as data owner or IT lead. What matters is that the decision rights are written down: who approves an agent, who may pause it and who accepts the remaining risk."
---

AI agent ownership means that named people answer for an agent's purpose, its technical setup and its shutdown. In Microsoft Entra Agent ID, a business sponsor is accountable for purpose and lifecycle, while a technical owner manages configuration. Add an AI steward who runs the process across all agents, and assign one accountable person to each decision.

A name in an inventory is not enough. The person also needs the right to act. For site and permission cleanup, see [roles for Copilot governance](https://www.m365.fm/community/u/mirko-p/blog/who-owns-the-cleanup-roles-for-copilot-governance/).

## Who is responsible for an AI agent's actions?

People are. Microsoft's Agent 365 guidance splits the responsibility into three relationships that shouldn't be treated as interchangeable.

- **Sponsor:** the business representative who is accountable for why the agent exists and whether it continues.
- **Owner:** the technical administrator for settings and credentials.
- **Manager:** the person who places the agent in the organizational hierarchy. A manager can request access packages for reporting agents but can't modify or delete them.

I add a fourth role, the **AI steward**. [AI stewardship](https://www.m365.fm/entity/ai-stewardship/) is continuous human ownership of an AI system from intake to retirement. The steward runs intake, pre-launch review, monitoring and escalation. It is an organizational role, not one you can assign in Entra.

## What is the difference between an agent owner and an agent sponsor?

An [agent sponsor](https://www.m365.fm/entity/agent-sponsor/) decides whether an agent should exist and keep running. An agent owner configures and operates it. Their Entra permissions follow that split.

| Question | Sponsor | Owner |
|---|---|---|
| Focus | Business purpose, lifecycle, access decisions | Configuration, credentials, operations |
| Required in Entra? | Yes, when an agent identity or blueprint is created | No, optional |
| Who can hold the role? | Users including guests, Microsoft 365 groups (not role-assignable), dynamic membership groups | Users including guests, service principals; no groups |
| Change application settings | No | Yes |
| Change the identity's sponsors | Yes | Yes |
| Disable the identity | Yes | Yes |
| Soft-delete the identity | Yes | Yes |
| Re-enable or restore it | No | Yes |
| Hard-delete the identity | No | Yes |

A sponsor can stop an agent alone but can't bring it back. And because owners are optional, an agent can be valid in Entra with no technical contact. Microsoft's best practices recommend assigning both at creation, and you can add several owners as backup.

### Who owns a Copilot Studio agent in Entra?

The agent owner in Copilot Studio becomes a sponsor of the Entra Agent ID, with fewer permissions than a full owner. Microsoft notes that some older agents might not have a sponsor yet. Agents created before the rollout in May 2026 continue to use app registrations until Microsoft or an admin migrates them. For those agents, the agent owner is added as an owner of the app registration.

So the maker often becomes sponsor by default. Check before launch whether that person can judge the agent's business value.

## What does a RACI for AI agent ownership look like?

A [RACI matrix](https://www.m365.fm/entity/raci-matrix/) lists each decision and marks who is Responsible, Accountable, Consulted and Informed. This is my starting draft, not a Microsoft template, with one accountable role per row.

| Decision or task | Sponsor (business) | Owner (technical) | AI steward | Security and IT | Legal, privacy |
|---|---|---|---|---|---|
| Define purpose and users | A/R | C | C | I | I |
| Classify risk at intake | C | C | A/R | C | C |
| Configure agent and credentials | I | A/R | I | C | I |
| Approve data access | A | R | C | C | C |
| Release to production | A | R | R | C | C |
| Accept remaining risk in writing | A/R | C | C | C | C |
| Pause the agent in an incident | A | R | R | R | I |
| Restore after an incident | A | R | C | C | I |
| Retire the agent | A | R | C | I | C |

Fill the cells with names, not departments. For high-risk agents, move risk acceptance to an executive above the sponsor. To identify them, use the scoring model in [AI agent risk assessment](https://www.m365.fm/community/u/mirko-p/blog/ai-agent-risk-assessment-microsoft-365/).

### Who may pause an agent?

The sponsor, owner, steward and security should all be allowed to pause without a meeting. Back the steward's right with access: a sponsor group that includes the steward, or an administrator who acts on request.

## How do you assign owners and sponsors in Microsoft Entra?

You need the Agent ID Administrator role, or you must already own the blueprint or agent identity.

1. In the Microsoft Entra admin center, go to **Entra ID > Agents > Agent identities**.
2. Select the agent identity.
3. Under **Access**, select **Owners and sponsors**.
4. Select **Add**, then **Add owner** or **Add sponsor**, and choose the people or, for sponsors, a supported group.
5. Repeat this for the blueprint under **Agent blueprints**.

To spot gaps, open the agent identities list, select **Choose columns** and add **Owners and Sponsors**. If you use a dynamic membership group as sponsor, sponsor authorization can take up to 24 hours to work after a rule or user change.

## What happens when an AI agent's owner leaves?

Ownership has to move to another person, ideally before the account is gone. There are two separate handovers.

**In Entra:** Lifecycle Workflows has mover and leaver tasks that transfer agent identity sponsorships to the sponsor's manager and email the manager or cosponsors. Add them to a workflow and test it. One Microsoft Learn page calls the transfer automatic, but don't rely on that untested. The tasks cover sponsors only, so replace a departing technical owner yourself. Treat the manager as a temporary holder, with a deadline to confirm, reassign or retire the agent.

**In the Microsoft 365 admin center:** go to **Agents > All agents**, select the agent and choose **Assign new owner**. This works for shared Agent Builder and Copilot Studio agents. The new owner gets edit and delete rights plus access to files the previous owner uploaded, and the previous owner loses all access.

Handle [orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) in the same offboarding step.

## How often should AI agent ownership be reviewed?

Microsoft's best practices suggest that sponsors attest every 6 to 12 months that an agent is still needed and properly configured, and that you look for orphaned agents every quarter. If a sponsor doesn't confirm, evaluate the agent for decommissioning.

My rule of thumb: no named sponsor, no production. If a sponsor stays silent after two reminders, disable the agent instead of deleting it, so an owner or administrator can re-enable it.

## Sources

- [Who is responsible for an agent's actions? (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-agent-365/guidance/agent-accountability)
- [Owners, sponsors and managers in Microsoft Entra Agent ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers)
- [Add and manage owners and sponsors for agent identities and blueprints (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/manage-owners-sponsors-agents)
- [Manage agent identities in your organization (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/manage-agent-identities-admin)
- [Best practices for Microsoft Entra Agent ID (Microsoft Learn)](https://learn.microsoft.com/entra/agent-id/best-practices-agent-id)
- [Agent identity sponsor tasks in Lifecycle Workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/agent-sponsor-tasks)
- [App registration, agent identities, and authentication in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/govern-agents-identities-overview)
- [Manage Entra Agent IDs in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-use-entra-agent-identities)
- [Governance and lifecycle actions for agents in the Microsoft 365 admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-actions?view=o365-worldwide)
