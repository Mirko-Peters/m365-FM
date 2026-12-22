---
title: "Conditional Access for AI Agents: Secure Them in Microsoft Entra"
summary: "Conditional Access for AI agents: block unapproved and high-risk agent identities, cover agent users and delegated access, then add ID Protection and sponsors."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [conditional-access, agent-id, microsoft-entra-id-protection, agent-identity-blueprint, agent-sponsor, ai-agent]
video: 6gJ6er_3mOI
video_title: "Microsoft Entra Agent ID Explained: Secure Your AI Agents"
video_date: 2026-12-03
keypoints:
  - "Conditional Access for agents requires Microsoft 365 E7, or a Microsoft Agent 365 license with at least Microsoft Entra ID P1 or Microsoft 365 E3. Agent risk policies also need Entra ID P2 or E5."
  - "A policy that targets agent identities supports only the Block grant. Agent user accounts can also be required to use a compliant device."
  - "The Agent risk condition and the agent user options are labeled Preview in the Microsoft Entra admin center."
  - "Targeting a blueprint covers every agent identity created from it, including agent identities created later."
  - "A policy that selects agent identities does not cover agents acting on behalf of a user. For delegated access, target the users."
  - "Conditional Access does not apply when an agent reaches data with an API key, so key-based access needs its own controls."
  - "ID Protection covers Agent ID identities; in on-behalf-of flows, risk goes to the user. Microsoft Learn says it will soon require a Microsoft Agent 365 license."
faq:
  - q: "Can I require MFA for an autonomous agent?"
    a: "No. For agent identities, Microsoft Learn lists Block access as the only grant control, because no interactive remediation is possible. When an agent acts on behalf of a user, Conditional Access evaluates the policies assigned to that user, so put an MFA requirement in a policy that targets users."
  - q: "Do my existing user policies already cover agent user accounts?"
    a: "No. Microsoft Learn states that policies scoped through the Users assignment do not apply to agent user accounts. You must select Agents under the assignment and choose all or selected agent users, which is a preview option."
  - q: "Do agents built before Microsoft Entra Agent ID get these controls?"
    a: "The agent options in Conditional Access and the Risky Agents report are built for agent identities from Microsoft Entra Agent ID. An older agent that runs on a plain app registration is not an agent identity, so don't expect these agent policies to cover it. Inventory such agents and plan to move them to Agent ID."
  - q: "Can I block access to a custom MCP server?"
    a: "Yes, if the MCP server has an enterprise application (service principal) in your tenant. Microsoft Learn names this as a prerequisite for every target resource, including custom MCP servers and OpenAPI tools."
---

Conditional Access for AI agents applies Microsoft Entra policies to an agent instead of a person. To set it up, start with two policies in report-only mode: block every agent identity except approved blueprints, and block high-risk agents. Then add separate policies for agent user accounts and for agents acting on behalf of users, because each access pattern is a different subject.

## What do you need for Conditional Access for AI agents?

You need a license that includes Agent 365, the Conditional Access Administrator role and at least one registered agent identity.

Per Microsoft Learn, the license is either **Microsoft 365 E7**, which includes Agent 365 and Microsoft Entra Suite, or a **Microsoft Agent 365** license with at least **Microsoft Entra ID P1** or **Microsoft 365 E3**. Policies that use the **Agent risk** condition additionally need **Microsoft Entra ID P2** or **Microsoft 365 E5** alongside Agent 365. Every target resource, including custom MCP servers and OpenAPI tools, needs an enterprise application (service principal) in your tenant.

Agent identities are created from an agent identity blueprint, which defines their configuration and manages an autonomous agent's credentials. For the registry and licensing background, read [Agent 365 and Microsoft Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## Which agents does a Conditional Access policy cover?

That depends on how the agent signs in. A policy for one pattern does not reach the others.

| Access pattern | Subject in the token | What to target | Grant controls | Status |
|---|---|---|---|---|
| Autonomous (app-only) | Agent identity | **Agents** > All or selected agent identities | Block access only | Agent risk condition is Preview |
| Agent user account | Agent's user account | **Agents** > All or selected agent users | Block, or require a compliant device | Agent user options are Preview |
| On behalf of a user | Signed-in user | **Users and groups** | Your normal user controls | Evaluated as the signed-in user |

Microsoft Learn is explicit: "Selecting an agent identity as the policy subject doesn't cover agent requests made on behalf of the user." It also says a policy that targets agent identities, even through a blueprint, covers only the agent identity, not the agent's user account.

Before writing any policy, note which of the three patterns each agent uses.

## How do you create a Conditional Access policy for autonomous agents?

Create a normal policy, but assign it to **Agents** instead of users. Microsoft Learn documents two starter policies.

**Policy 1: allow only approved agents**

1. Sign in to the Microsoft Entra admin center as at least a Conditional Access Administrator.
2. Browse to **Entra ID** > **Conditional Access** > **Policies** and select **New policy**.
3. Under **Assignments**, select **Users, agents or workload identities**. Under **What does this policy apply to?**, select **Agents**.
4. Include **All agent identities**. Under **Exclude**, choose **Select individual agent identities** and pick your approved blueprints on the **Agent blueprint principals** tab, or single agents on the **Agent identities** tab.
5. Under **Target resources**, include **All resources (formerly 'All cloud apps')**.
6. Under **Grant**, select **Block**.
7. Set **Enable policy** to **Report-only** and select **Create**.

**Policy 2: block high-risk agents.** Use the same assignment and resources. Under **Conditions** > **Agent risk (Preview)**, set **Configure** to **Yes** and select **High**. Grant: **Block**, again in report-only mode first.

Excluding a blueprint covers every agent identity created from it, including future ones. For larger fleets, you can tag agents with custom security attributes and target those attributes in the policy instead of picking agents one by one.

Review the report-only results for a few weeks, then switch **Enable policy** to **On**. Check the allow-list policy most carefully, because it blocks forgotten agents.

## How do you secure agents that act as users?

Agent user accounts need their own policy, because user-scoped policies do not apply to them. Under **What does this policy apply to?**, choose **Agents**, then **All agent users (Preview)** or **Select agent users (Preview)**.

Agent user policies support more conditions than agent identity policies: **Agent risk (Preview)**, **Agent execution environments (Preview)**, device platforms, device filters and compliant network locations. As grant controls, you can block or require a compliant device. Microsoft Learn warns that agents running directly in cloud infrastructure may not send device compliance signals, so scope that control to endpoint sessions with the **Agent execution environments** condition. Compliant network locations only apply to agents on endpoints with the Global Secure Access client.

One limit: you cannot include or exclude agent user accounts by group membership.

## Where does Conditional Access not protect agents?

Conditional Access only sees tokens that Microsoft Entra issues. Microsoft Learn lists these gaps:

- An agent that uses an **API key** bypasses Conditional Access completely.
- The blueprint's token request to Microsoft Graph to **create** agent identities or agent user accounts is not evaluated.
- The intermediate token exchange via `AAD Token Exchange Endpoint: Public` is not evaluated. Tokens scoped to that endpoint cannot call Microsoft Graph.
- Policies do not apply when **security defaults** are enabled.

Lock down blueprint creation, too. Per Microsoft Learn, if the tenant setting **Users can create agent blueprints** is **Yes**, any user can create one; otherwise the Agent ID Developer and Agent ID Administrator roles can. Check that setting separately from your app registration settings.

## How does ID Protection detect risky agents?

ID Protection calculates risk for Microsoft Entra Agent ID identities and feeds it into the **Agent risk** condition.

The **Risky Agents** report is in the ID Protection navigation menu. Microsoft Learn lists detections such as sign-in spike, suspicious credential usage, unfamiliar resource access and Entra directory reconnaissance, and states that all risk detections for agents are currently offline. In on-behalf-of flows, risk is attributed to the user, not the agent. From the report you can confirm compromise, confirm safe, dismiss risk or disable the agent. It also says ID Protection for agents will soon require a Microsoft Agent 365 license, without giving a date. For the user side, see [how Microsoft Entra ID Protection works](https://www.m365.fm/community/u/mirko-p/blog/microsoft-entra-id-protection-how-it-works/).

## What else keeps an agent's access under control?

Conditional Access decides when an agent may sign in. Governance decides how long it keeps access and who answers for it.

- **Sponsors:** Microsoft Learn defines sponsors as human users accountable for an agent's lifecycle and access. When a sponsor leaves, sponsorship can transfer to their manager automatically.
- **Access packages:** the agent, its sponsor or an administrator can request or assign them. When the assignment expires, the agent loses access.
- **Inactivity:** a default policy disables inactive agent identities if no new activity is detected.

Governance uses the same base licensing as Conditional Access for agents. If you are new to policy design, start with [what Conditional Access is in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/what-is-conditional-access-microsoft-365/) and the [Conditional Access entity page](https://www.m365.fm/entity/conditional-access/).

## Sources

- https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/howto-target-agent-identities
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-autonomous-agents
- https://learn.microsoft.com/en-us/entra/id-protection/concept-risky-agents
- https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview
- https://learn.microsoft.com/en-us/entra/agent-id/create-blueprint
- https://learn.microsoft.com/en-us/entra/agent-id/security-for-ai-overview
