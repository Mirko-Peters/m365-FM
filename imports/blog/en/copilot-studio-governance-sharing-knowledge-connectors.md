---
title: "Copilot Studio Governance: How to Govern Agents in 6 Controls"
summary: "Copilot Studio governance means controlling each agent's reach: sharing, knowledge sources, connectors and data policies, sign-in and environments."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [copilot-studio, managed-environments, dlp, power-platform-admin-center, copilot-governance]
video: lNc4Oo--B_I
video_title: "Why Copilot Studio Agents Fail: The Governance Secret"
video_date: 2026-11-25
keypoints:
  - "Copilot Studio governance is less about who built an agent and more about what it can reach: knowledge, identity, connectors, channels and environments."
  - "The Copilot Studio security scan warns makers before publishing when they pick No authentication, maker-provided credentials or sharing with everyone in the organization."
  - "SharePoint, Dataverse and connector-based knowledge use the agent user's Microsoft Entra ID authentication, so users only see content they can already access."
  - "Uploaded documents and public websites are listed with authentication None, so everyone who can use the agent can get answers from them."
  - "When an agent violates a data policy, Copilot Studio blocks publishing and shows the maker an error with a downloadable list of violations."
  - "Managed Environments sharing limits can stop makers from sharing agents with security groups and cap the number of viewers per agent."
faq:
  - q: "Who can change governance settings for Copilot Studio agents?"
    a: "Data policies are created in the Power Platform admin center by a tenant admin or a user with the Environment Admin role. Sharing limits and environment routing are also set in the Power Platform admin center. Authentication, credentials and sharing of a single agent are set by its makers, which is why the tenant-level guardrails matter."
  - q: "Do I need Managed Environments to govern Copilot Studio?"
    a: "Not for data policies, which apply to all environments in their scope. Sharing limits for agents are configured under Edit Managed Environments, and environment routing requires Managed Environments because every routed developer environment is created as managed. Managed developer environments need premium licenses to run Power Platform assets."
  - q: "Can I block agents that don't require sign-in?"
    a: "Yes. Block the connector named Chat without Microsoft Entra ID authentication in Copilot Studio in a data policy. Makers in that policy's environments then can't select No authentication, and agents that use it can't be published."
  - q: "Can an exemption keep an old agent outside data policies?"
    a: "No. Microsoft Learn says data policy enforcement has applied to all tenants since early 2025 and that the earlier exemption is no longer supported. Agents that were exempted are now subject to enforcement."
  - q: "How is this different from controlling Copilot Studio costs?"
    a: "Cost control is about Copilot Credits, overage settings and per-agent limits. Governance of reach is about what an agent can read, do and who can talk to it. Both run in the Power Platform admin center, but they answer different questions."
---

Copilot Studio governance means controlling what each agent can reach, not only who built it. In practice you govern six things: who the agent is shared with, which knowledge sources it reads, which connectors and channels data policies allow, how users sign in, which credentials tools use, and in which environment the agent is built and published. The tenant-wide guardrails live in the Power Platform admin center.

## Why do Copilot Studio agents need different governance than apps?

An agent with generative orchestration decides per question which source to read and which tool to call, so its reach depends on settings, not on a fixed path.

A maker can add an HR site as knowledge, keep a tool on maker credentials and share the agent with everyone in one afternoon. Each click is allowed; together they expose data.

## Which Copilot Studio governance controls matter most?

The table maps each control to where it is set.

| Control | Risk it limits | Where it is set | Who sets it |
|---|---|---|---|
| Sharing | Too many people can use or edit an agent | Agent sharing, plus Managed Environments sharing limits | Maker, admin |
| Knowledge sources | Agent answers from content it shouldn't | Agent knowledge, data policy connector endpoints | Maker, admin |
| Connectors and HTTP | Agent acts on systems or sends data out | Data policies in the Power Platform admin center | Admin |
| Authentication | Anyone with the link can chat | Settings > Security > Authentication, data policy | Maker, admin |
| Tool credentials | Users act with the maker's permissions | Tool settings (end-user vs. maker-provided credentials) | Maker |
| Environments | Agents built in the default environment | Environment routing, Managed Environments | Admin |

Microsoft's own [zoned governance guidance](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/sec-gov-phase2) groups agents into three zones: Citizen Development, Partnered Development and Professional Development. Zone 1 agents stay private to the maker; Zone 2 adds IT review and admin approval to publish.

## How do you control Copilot Studio agent sharing?

A new agent is shared with no one. Keep that default and add a tenant guardrail. The security scan warns the maker before publishing when the agent is shared with everyone in the organization.

The warning doesn't stop the maker. Managed Environments sharing limits do. Under **Manage** > **Environments** > select the environment > **Edit Managed Environments** > **Manage sharing**, admins can:

- Turn off **Let people grant Editor permissions when agents are shared**.
- Turn off **Let people grant Viewer permissions when agents are shared**. This also blocks sharing with security groups.
- Select **Only share with individuals (no security groups)** and **Limit number of viewers who can access each agent**.

My rule of thumb for production: few owners, a named co-owner and one security group per agent audience. Sharing with everyone should be a documented exception with an owner and a reason.

## How do you govern knowledge sources?

Fix permissions at the source first. Microsoft Learn lists SharePoint, Dataverse and enterprise data through Microsoft 365 Copilot connectors with "Agent user's Microsoft Entra ID authentication": the agent only surfaces content that the asking user can access.

Two points need extra care. Public websites and uploaded documents are listed with authentication "None", so every user of the agent can get answers from an uploaded file. And security trimming can't fix oversharing: if a payroll file is open to everyone, the agent will find it for everyone.

Admins can allow or deny specific SharePoint or website endpoints used as knowledge under **Configure connector** > **Connector endpoints** in a data policy.

## How do data policies govern Copilot Studio connectors and channels?

Data policies decide which connectors, channels and features an agent may use, and Copilot Studio enforces them in real time. You create them under **Security** > **Data and privacy** > **Data policy** in the Power Platform admin center.

Besides ordinary connectors, Copilot Studio uses its own policy connectors, for example **Chat without Microsoft Entra ID authentication in Copilot Studio**, **HTTP**, **Direct Line channels in Copilot Studio** and **Microsoft Teams + Microsoft 365 Channel in Copilot Studio**.

When an agent violates a policy, the Publish button is unavailable, the maker sees an error banner and can download a file with one row per violation. Blocked connectors appear disabled when the maker adds tools. Microsoft Learn says enforcement has applied to all tenants since early 2025, with no exemptions.

My recommendation: one policy per environment tier, not one for the tenant. A sandbox policy blocks HTTP, custom connectors and public channels. A production policy allows only the connectors that environment's agents need. The article on [DLP gaps in Fabric and Power Platform](https://www.m365.fm/community/u/mirko-p/blog/dlp-for-fabric-and-power-platform-gaps/) covers where data policies stop.

## How do you enforce authentication and user credentials?

Keep **Authenticate with Microsoft** and **End user credentials**, and block the alternative with policy. Copilot Studio offers three options under **Settings** > **Security** > **Authentication**: No authentication, Authenticate with Microsoft and Authenticate manually. Learn states that No authentication "allows anyone who has the link to chat" with the agent.

To make sign-in a rule rather than a habit, block **Chat without Microsoft Entra ID authentication in Copilot Studio** in production data policies. For tools, the security scan warns when a maker switches from end-user credentials to maker-provided credentials. A tool on maker credentials acts with the maker's rights for every user. If an agent truly needs a fixed identity, use a dedicated account scoped to only the actions it performs.

## How should you set up environments for Copilot Studio agents?

Route makers away from the default environment and give production stricter rules. Environment routing, under **Manage** > **Tenant settings** > **Environment routing**, sends new makers in Copilot Studio to their own developer environments. It is off by default and requires Managed Environments, because routed environments are created as managed. Routed environments get no environment-specific data policies: they inherit tenant-level data policies.

Promote agents through solutions with connection references, so the maker's connection stays behind. See [Managed Environments](https://www.m365.fm/entity/managed-environments/).

## Copilot Studio governance checklist

Check these six points when you promote an agent to production, not after go-live:

1. **Sharing:** a named security group, not everyone; Managed Environments sharing limits set so they still allow that group.
2. **Knowledge:** source permissions fixed; no sensitive uploaded files.
3. **Data policy:** HTTP, custom connectors and public channels blocked unless needed.
4. **Authentication:** Authenticate with Microsoft, with No authentication blocked by policy.
5. **Tool credentials:** end-user credentials, or a narrowly scoped dedicated account.
6. **Environment:** not the default environment; promoted through a solution.

## What should you check after an agent is published?

A channel added after go-live can widen who reaches the agent. Microsoft Learn lists maker audit logs in Microsoft Purview and agent activity in Microsoft Sentinel for monitoring. For attack testing, see [how to red team Copilot Studio agents](https://www.m365.fm/community/u/mirko-p/blog/red-team-copilot-studio-agents/) and [how to prevent prompt injection and data leakage](https://www.m365.fm/community/u/mirko-p/blog/prevent-prompt-injection-data-leakage-copilot-studio-agents/). Credit limits and capacity are covered in [auditing Copilot Studio billing and capacity](https://www.m365.fm/community/u/mirko-p/blog/audit-copilot-studio-billing-capacity-governance-controls/).

## Sources

- [Security and governance in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-and-governance)
- [Configure data policies for agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)
- [Limit sharing in Managed Environments (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-sharing-limits)
- [Configure user authentication in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication)
- [Knowledge sources overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio)
- [Automatic security scan in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/security-scan)
- [Environment routing (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/default-environment-routing)
- [Implement a zoned governance strategy (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/sec-gov-phase2)
