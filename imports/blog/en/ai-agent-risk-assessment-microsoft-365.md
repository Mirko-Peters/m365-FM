---
title: "AI Agent Risk Assessment in Microsoft 365: Score and Fix First"
summary: "AI agent risk assessment in Microsoft 365: score each agent on identity, data, permissions, network, monitoring and lifecycle, then fix the lowest scores first."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [ai-agent, agent-id, microsoft-graph-permissions, endpoint-dlp, global-secure-access, power-automate]
video: 6qQFkhrPtds
video_title: "How Copilot, Power Automate, and Graph Permissions Quietly Expand Your Attack Surface"
video_date: 2026-10-21
keypoints:
  - "This AI agent risk assessment uses my own rubric, not a Microsoft standard: each agent gets 0 to 5 points on identity, data, permissions, network, monitoring and lifecycle."
  - "When an agent acts on behalf of a user, Conditional Access evaluates the user's policies, not policies that target the agent identity."
  - "Microsoft Entra Agent ID best practices recommend a sponsor for every blueprint and agent identity, plus a technical owner."
  - "Sites.Selected and the other Selected Graph scopes give an app no access until it is explicitly assigned to a specific site, list or file."
  - "Exchange Online RBAC for Applications limits app mailbox access to a resource scope, but an unscoped Entra grant of the same permission cancels the scoping."
  - "Purview endpoint DLP can audit, warn or block pasting sensitive content into browser sites listed in a sensitive service domain group."
faq:
  - q: "How often should I rerun the AI agent risk assessment?"
    a: "Rerun it whenever an agent gains a connector, a Graph permission or a new data source, and at least once a quarter for all production agents. My rule of thumb: tie the rescore to the same moment as your access review, so the score and the permissions are checked together."
  - q: "Does Microsoft 365 Copilot itself need a risk score?"
    a: "Copilot respects the signed-in user's permissions, so its risk mostly reflects your oversharing. Score the custom agents, flows and apps built around it. Fix overshared SharePoint and OneDrive content first, because any agent running as a user can reach the same files."
  - q: "What licenses do Conditional Access and governance for agent identities need?"
    a: "Microsoft Learn lists Microsoft 365 E7, which includes Agent 365 and Microsoft Entra Suite, or a Microsoft Agent 365 license paired with at least Microsoft Entra P1 or Microsoft 365 E3. Check the current pages before you buy, because agent licensing changed several times in 2026."
  - q: "Can I score Power Automate flows the same way as Copilot Studio agents?"
    a: "Yes. A flow that reads mail, files or calendars and sends data elsewhere has the same six risk areas. Flows that run on a person's connection score zero on identity, because you can't isolate them without disabling that person."
  - q: "What is a quick win if an agent scores high risk?"
    a: "Replace the broad permission first. Swap a tenant-wide Graph grant for Sites.Selected or a scoped Exchange role, remove the unscoped consent, and turn on a DLP paste rule for AI sites in audit mode. Those changes shrink what the agent can reach without breaking the business process."
---

An AI agent risk assessment in Microsoft 365 scores every Copilot Studio agent, Power Automate flow and Graph-connected app on six areas: identity, data, permissions, network, monitoring and lifecycle. Microsoft doesn't publish an official agent score, so this rubric is my own: each area gets 0 to 5 points, and a higher score means lower risk. Fix the lowest totals first, because they point to agents that run as people, touch unlabeled data or call destinations nobody logs.

## Why do AI agents expand the Microsoft 365 attack surface?

Agents combine broad permissions, forgotten data and outbound connections in one process. A flow built to find meeting slots can read every calendar and post results to an external webhook.

The hardest risk to see is an agent that runs as a human. In the on-behalf-of flow, "Conditional Access evaluates policies assigned to that user," not policies that target the agent identity, and ID Protection attributes the risky activity to the user.

## How do you score AI agent risk in Microsoft 365?

The rubric adapts the one from the video. The core rule: **an area with a red flag scores 0. Otherwise, give 1 point for each control in place, up to 5.** Add the six areas (maximum 30) and sort the list.

| Area | Five controls, 1 point each | Red flag (area scores 0) |
|---|---|---|
| Identity | Own agent identity; blueprint; Conditional Access policy for the agent; no client secret; high-risk block policy | Runs as a person or shared account |
| Data | Labeled sources; encrypting labels; DLP paste rule; Browser or Network Data Security; AI-site rules set to block | No labeled sources |
| Permissions | No `.All` grant; Selected scopes; scoped Exchange role; delegated where enough; expiring exceptions | Tenant-wide `.All` grant without expiry |
| Network | Global Secure Access; allow list; exported traffic logs; unknown-destination alert; third-party connectors blocked | Destinations you can't name |
| Monitoring | Sign-in alerts; audit alerts; risk detections exported beyond 90 days; risky-agent review; tested disable playbook | No logs |
| Lifecycle | Technical owner; sponsor attests every 6 to 12 months; expiring access package; inactivity policy; decommission step | No owner, no end date |

Triage bands (my rule of thumb):

| Total | Risk | Action |
|---|---|---|
| 0-8 | High | Fix now |
| 9-16 | Elevated | 30-day sprint |
| 17-25 | Moderate | Quarterly review |
| 26-30 | Low | Template for new agents |

Any red flag jumps the queue regardless of the total, starting with Identity and Network.

### Example: the meeting-slot flow

The flow from above runs on its builder's connection with a tenant-wide grant.

| Area | Score | Reason |
|---|---|---|
| Identity | 0 | Red flag: runs as a person |
| Data | 1 | Some sources labeled |
| Permissions | 0 | Red flag: tenant-wide `.All` grant |
| Network | 0 | Red flag: unnamed webhook |
| Monitoring | 1 | Builder's sign-in alerts only |
| Lifecycle | 1 | Builder is the owner |
| **Total** | **3** | High, fix now |

A dedicated identity, a scoped Exchange role and an allow-listed or blocked webhook clear all three red flags. The total stays high, so add cheap points next: a sponsor, exported traffic logs and an end date.

## How do you raise the identity score?

Give every agent its own identity, then attach policy to it. Microsoft Entra Agent ID best practices say to plan blueprints first, give separately managed agents distinct identities, and prefer managed identities or certificates over client secrets in production.

- **Conditional Access** can target an agent identity or a blueprint. A blueprint policy applies to every agent identity created from it, including later ones.
- **ID Protection for agents** defines detections such as sign-in spikes; Microsoft Learn currently marks them as offline. An admin can confirm compromise, which sets the risk to High and triggers high-risk block policies, or disable the agent.

See the [Agent 365 and Entra Agent ID overview](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) for registry and licensing.

## How do you reduce Graph permission risk for agents?

Microsoft Graph Selected scopes, such as `Sites.Selected` and `Files.SelectedOperations.Selected`, start with no access. Access needs an explicit assignment on a specific site, list, item or file with a role such as read or write.

For mail, Exchange Online RBAC for Applications assigns a role like `Application Mail.Read` scoped to, for example, an administrative unit with one shared mailbox. The permissions are a union: an unscoped `Mail.Read` grant in Microsoft Entra plus a scoped grant in Exchange "results in no effective resource scoping." Remove the Entra consent, or the scope has no effect.

For delegated versus application permissions, see [how to choose least privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

## How do you stop agents and users from leaking data to AI sites?

Label the data, then enforce at the device. Microsoft Purview endpoint DLP has a **Paste to supported browsers** activity that works with a **sensitive service domain group** defined in Endpoint settings. Rules can **Audit**, **Block with override** or **Block**.

Microsoft's shadow AI guidance adds Browser Data Security in Edge for AI prompts and Network Data Security for other browsers, apps and APIs, and says to start in simulation mode. My rule: audit for a week, check activity explorer, then set sites with real hits to block with override.

## How do you see where an agent actually sends data?

Route traffic through Global Secure Access. Its traffic logs show who accessed what, the destination FQDN, the device category and whether the session was allowed. For alerts, send the `NetworkAccessTrafficLogs` category to Log Analytics with a diagnostic setting.

Power Platform data policies sort connectors into Business, Non-Business and Blocked groups. Business and Non-Business connectors can't share data in the same app or flow, and you can block all third-party connectors. Nonblockable ones, such as SharePoint and Microsoft Teams, need advanced connector policies. For orphaned flows, see [recover Power Automate flows after the owner leaves](https://www.m365.fm/community/u/mirko-p/blog/recover-power-automate-flows-after-the-owner-leaves/).

## How do you raise the monitoring and lifecycle scores?

Microsoft Entra Agent ID best practices recommend sign-in alerts for unusual patterns and audit alerts on credential, permission and role changes outside your deployment pipeline. ID Protection keeps agent risk detections for up to 90 days, so export them.

Every agent needs a technical owner and a sponsor, who attests every 6 to 12 months. If a sponsor ignores an expiring access package, the agent loses access. A default inactivity policy disables inactive agent identities after notifying the relevant users.

## How do you run an AI agent risk assessment step by step?

1. **List** your ten most-used agents, flows and apps, for example from the Agent 365 overview in the Microsoft 365 admin center.
2. **Score** each one with the rubric, noting reasons.
3. **Fix red flags** first, then the lowest totals.
4. **Rescore** after every change and at least quarterly.
5. **Publish** the scores so builders copy well-scored agents. See also [Microsoft Entra Agent ID](https://www.m365.fm/entity/agent-id/) and [endpoint DLP](https://www.m365.fm/entity/endpoint-dlp/).

## Sources

- [Conditional Access for agents (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id)
- [Risky agents in ID Protection (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/concept-risky-agents)
- [Governing agent identities (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview)
- [Best practices for Microsoft Entra Agent ID (Microsoft Learn)](https://learn.microsoft.com/entra/agent-id/best-practices-agent-id)
- [Overview of Selected permissions in Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/graph/permissions-selected-overview)
- [Role Based Access Control for Applications in Exchange Online (Microsoft Learn)](https://learn.microsoft.com/Exchange/permissions-exo/application-rbac)
- [Restrict paste of sensitive content into browsers with endpoint DLP (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/endpoint-dlp-create-policy-restrict-paste-in-browsers)
- [Prevent data leak to shadow AI, step 3 (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/deploymentmodels/depmod-data-leak-shadow-ai-step3)
- [Global Secure Access traffic logs (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-view-traffic-logs)
- [Power Platform connector classification (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification)
- [Secure AI agents at scale using Microsoft Agent 365 (Microsoft Learn)](https://learn.microsoft.com/security/security-for-ai/agent-365-security)
