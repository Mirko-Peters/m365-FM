---
title: "Agent 365 Registry Missing Agents or Failed Actions: Fixes"
summary: "Agent 365 registry missing agents or admin actions failing? Check filters, drafts, duplicate entries, registry sync, roles and the Power Platform IP firewall."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [agent-365, agent-registry, agent-sprawl, copilot-studio, power-platform, shadow-ai]
video: oGyQASHkpko
video_title: "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company"
video_date: 2026-11-28
keypoints:
  - "An active filter is the first thing Microsoft Learn tells you to check when agents you expect are missing from the registry."
  - "Only Copilot Studio drafts are visible in the admin center. Drafts from Agent Builder, Foundry and SharePoint are not supported yet."
  - "Agents from non-Microsoft platforms appear only after you connect the platform and start Sync agents manually. Agent 365 does not sync on a schedule."
  - "One Copilot Studio agent can appear as Shared by creator and as Published by your org. Removing one entry does not remove the other."
  - "Admin actions fail on agents in environments with the Power Platform IP firewall in active enforcement mode. The workaround is the Power Platform API."
  - "Deleted agents stay recoverable for 30 days under All agents > Deleted before Microsoft 365 removes them permanently."
faq:
  - q: "Why does the Agent 365 overview show fewer platforms than the registry?"
    a: "The overview card shows only the top five platforms. Open the Registry tab to see all platforms and agents. Microsoft also notes that registry and analytics data use different ingestion timing, so small count differences between pages are expected."
  - q: "Why do usage numbers for third-party agents look too low?"
    a: "Data collection for third-party agents starts when Agent 365 licenses are activated. The overview metrics cover 30 days, so the first weeks show less than a full window and fill in over time."
  - q: "Can an AI Administrator fix every agent problem alone?"
    a: "No. The AI Administrator can install, approve and manage agents, but some actions need extra roles. Starting or stopping a Microsoft Foundry agent needs the Azure AI Owner role, and opening Purview insider risk alerts from the registry needs IRM Analyst or IRM Investigator."
  - q: "Does blocking an agent revoke its connections and permissions?"
    a: "Not necessarily. Microsoft Learn says approving or blocking an agent doesn't necessarily grant or revoke permissions or credentials for connected services. Review the agent's permissions and connections separately after you block it."
  - q: "Why don't I see risk counts in the registry?"
    a: "Risk signals need an E7 or Agent 365 license in the tenant. When they are available, the counts can lag the Purview, Entra and Defender portals by up to one hour, and a zero means no active signals."
---

When agents are missing from the Agent 365 registry, the cause is usually one of five things: an active filter, a draft that isn't supported yet, a non-Microsoft platform that was never synced, a duplicate entry you didn't recognize, or a role without the right permissions. When admin actions fail, check the Power Platform IP firewall first.

The Agent 365 registry is the list of agents available to your organization under **Agents** > **All agents** > **Registry** in the Microsoft 365 admin center. It only fights agent sprawl if it is complete and if your actions actually land. This guide covers both failure types, with the fix Microsoft documents for each. For the basics of what Agent 365 is, read [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## Why are agents missing from the Agent 365 registry?

Most missing agents are either filtered out, still in draft, or come from a connected platform that hasn't been synced yet. Work through the table from top to bottom.

| Symptom | Likely cause | Fix |
|---|---|---|
| Expected agents don't show in the list | An existing filter is set | Clear Status, Publisher Type, Channel, Platform and Data source filters |
| Draft agent not visible | Only Copilot Studio drafts are supported | Open the draft in the tool where it was built (Agent Builder, Foundry or SharePoint) |
| Copilot Studio agent missing after publishing | Publishing in Copilot Studio alone might not surface it | Use See agent in Microsoft 365 or submit it for admin approval |
| Agent from Amazon Bedrock, Vertex AI or Agentforce missing | Platform not connected or not synced | Connect the platform and select Sync agents |
| Agent shows up twice | Two lifecycle records by design | Check which entry you act on |
| Platform missing on the overview | Overview card shows the top 5 only | Use the Registry tab |
| You can't see the registry at all | Role without registry view | Use a role that can view the registry, such as AI Administrator, Security Reader or Reports Reader |

My rule of thumb: never count agents from the overview page. The registry is the source of truth, and the overview is a summary with its own timing.

### Are draft agents shown in Agent 365?

Only drafts from Copilot Studio are visible today. Microsoft Learn states that drafts from Agent Builder, Microsoft Foundry and SharePoint aren't currently supported. If a department tells you they "built an agent" and you can't find it, ask where they built it and whether it is still a draft.

### How do agents from other platforms get into the registry?

Through connected platforms, also called registry sync. Under **Agents** > **All agents**, select **Manage** in the **Connected platforms** web part, then **+ Connect a platform**, enter the provider values, validate and save. Supported sources include Amazon Bedrock, Google Vertex AI, Salesforce Agentforce, Databricks Genie, Anthropic Claude Managed Agents, Oracle Generative AI Agents and Snowflake Cortex.

Synchronization is manual. You must select **Sync agents** yourself, and Agent 365 doesn't sync on a schedule. If agents still don't appear after a sync, Microsoft's troubleshooting steps point to three checks: whether the agents are inside the account, project or region the connection covers, whether the source credentials can list them, and whether the discovery permissions from the provider guide are in place. Validation can also fail with "Authentication failed" when the source platform blocks the Agent 365 outbound IP addresses, even if the key is correct.

The reverse problem exists too. Deletion reconciliation isn't guaranteed, so an agent removed from the source can stay in the registry until you remove it there.

## Why does the same agent appear twice in the registry?

One Copilot Studio agent can appear as **Shared by creator** and as **Published by your org**. Microsoft calls this expected and by design, because each entry is a separate lifecycle and publisher record.

**See agent in Microsoft 365** creates the Shared by creator entry, often for testing. Submitting the agent for approval and having an admin publish it creates the Published by your org entry. Actions differ per entry: some offer Delete, some Remove, some only Block. Removing one entry does not remove the other. This is the classic case where an admin deletes the "duplicate" and the agent is still there the next day.

## Why do Agent 365 admin actions fail?

Admin actions fail when the agent sits in a Power Platform environment with the IP firewall in active enforcement mode, or when your role can't act.

### Power Platform IP firewall

An Agent 365 admin action on an agent in a Power Platform environment with the IP firewall in active enforcement mode fails because the request comes from the upstream service's IP address, not from your admin client, so the firewall rejects it. In audit-only mode the action succeeds and only raises an alert in Microsoft Purview.

To check the mode, open the Power Platform admin center, go to **Security** > **Identity and access** > **IP firewall**, select the environment and open the **Advanced** tab. Active enforcement means IP Firewall is On and audit-only mode is Off. The documented workaround is to run the action against the Power Platform API, for example to reassign ownership of orphaned agents or to quarantine noncompliant agents.

### Roles that can see but not act

Only Global Administrator and AI Administrator can install, modify, approve and manage agent configurations. Global Reader and AI Reader have read-only access to tools and settings, and roles like Security Reader or Reports Reader can view the registry but not configure agents. Product roles such as Power Platform Administrator govern only inside their own product. Starting or stopping a Microsoft Foundry agent needs the **Azure AI Owner** role in addition.

My recommendation: give your agent governance team the AI Administrator role and keep Global Administrator for emergencies, as Microsoft advises.

## Can you restore a deleted agent in Agent 365?

Yes, for 30 days. Delete in the Agent 365 registry is a soft delete. The agent becomes unavailable, but its ID, metadata, channels, ownership and connections are kept for 30 days. Restore it under **Agents** > **All agents** > **Deleted** > **Restore agent**. After 30 days, Microsoft 365 deletes it permanently. Soft delete, restore and permanent delete are recorded in the audit log.

## How do you fix ownerless agents in Agent 365?

Shared agents become ownerless when the creator is deleted from the organization. For Agent Builder and Copilot Studio agents, select the agent and use **Assign new owner**. The new owner gets full edit and delete rights, and the previous owner loses all access. This isn't supported for Microsoft-built agents. For Agent Builder agents you can also add more owners, but you can't remove the last one.

If ownership changes fail, check the IP firewall again: the Power Platform API offers a separate path for orphaned agents. For the broader governance picture, see [who can create and reach SharePoint agents](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/) and the [agent sprawl](https://www.m365.fm/entity/agent-sprawl/) and [shadow AI](https://www.m365.fm/entity/shadow-ai/) entries.

## Sources

- [Agent Registry in Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-registry-overview)
- [Agent actions in Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-actions)
- [Agent overview in Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-365-overview)
- [Connected platforms (registry sync)](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)
- [Troubleshoot connected platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/troubleshoot-connected-platforms)
- [Agent roles and permissions](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-roles-perms)
- [Manage agents in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/manage-copilot-agents-integrated-apps)
- [IP firewall in Power Platform environments](https://learn.microsoft.com/en-us/power-platform/admin/ip-firewall)
