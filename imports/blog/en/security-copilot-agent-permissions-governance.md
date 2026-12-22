---
title: "Security Copilot Agent Permissions: How to Govern Agents Safely"
summary: "Security Copilot agent permissions decide what an agent can read and change. Use an agent identity, least privilege, approval gates and feedback reviews."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [microsoft-security-copilot, agent-id, defender-for-office-365, conditional-access, autonomous-agent]
video: 7uYx2lQcKRQ
video_title: "Beyond the Prompt   Building the Security Agent Fabric"
video_date: 2026-12-02
keypoints:
  - "Microsoft recommends a dedicated agent identity for Microsoft-built Security Copilot agents instead of an existing user account."
  - "An agent connected to a user account inherits that user's access and permissions while it's active."
  - "The Phishing Triage Agent reads only emails associated with alerts, not all mailboxes, and can manage alerts."
  - "The Phishing Triage Agent resolves false positives itself and leaves true positives open for an analyst."
  - "New Conditional Access policies suggested by the optimization agent are created in report-only mode and need admin approval to turn on."
  - "Agent feedback is stored in the agent's memory and can be rejected again, so feedback needs a review owner."
faq:
  - q: "Can a Security Copilot agent run under a PIM-activated admin account?"
    a: "Not for the Phishing Triage Agent. Microsoft states that the agent's specified user identity isn't compatible with PIM or Temporary Access Pass. Use the recommended agent identity instead, which avoids tying the agent to a human admin's role activation."
  - q: "Can I trim the permissions of a Microsoft-built agent identity?"
    a: "Not for Microsoft Entra agents such as the Conditional Access Optimization Agent: their agent identity gets fixed permissions that can't be changed or removed. For other agents, such as the Phishing Triage Agent, the person who sets it up grants the needed permissions. Either way, you control scope through which agents you turn on, their settings, their triggers and who may approve their suggestions."
  - q: "Does pausing an agent stop Security Copilot costs?"
    a: "Not necessarily. Agents use Security Compute Units like other Security Copilot features. For the Conditional Access Optimization Agent, Microsoft notes that turning off the agent doesn't stop the monthly billing for the SCU, so capacity planning stays separate."
  - q: "What happens to agent feedback when I remove the agent?"
    a: "For the Phishing Triage Agent, removing it deletes all stored feedback and stops triage for new incidents. If you only want a temporary stop, pause the agent instead."
  - q: "Who can see what a Security Copilot agent did?"
    a: "Activity appears on the agent's page and, for the Phishing Triage Agent, on a Performance tab and an agent card above the incident queue. Microsoft Entra agents such as the Conditional Access Optimization Agent show the context, reasoning and activity history behind each suggestion."
---

Security Copilot agent permissions decide what an agent may read and change in your tenant, and they come from the identity the agent runs under. Microsoft recommends a dedicated agent identity, not a borrowed user account. Combine that with least privilege, human approval for high-impact changes and a reviewed feedback loop, and agents can work without becoming unmonitored admins.

An agent that resolves alerts is acting like a security operator. An agent that writes Conditional Access policies is touching your identity perimeter. Treat both as privileged identities with a job description.

## Which identity should a Security Copilot agent run under?

Use an agent identity. For Microsoft-built agents you choose between creating an agent identity or connecting an existing user account, and Microsoft recommends the agent identity.

An **agent identity** is an identity account in Microsoft Entra ID that gives an AI agent its own identification and authentication, so its activity isn't mixed with a human's. With a **user account identity**, the agent inherits that user's access and permissions while it's active. If the user is a Security Administrator with broad rights, so is the agent.

| Option | What the agent can access | Audit trail | Main risk |
|---|---|---|---|
| Agent identity (Microsoft Entra Agent ID) | Permissions granted for its task | Separate from human users | Low, if the agent's scope fits the job |
| Existing user account | Everything that user can access | Mixed with the human's activity | Over-privilege, and breakage when the user changes roles |

The Phishing Triage Agent adds a hard limit: a specified user identity isn't compatible with PIM or Temporary Access Pass, because they don't support long-term background operations. A Conditional Access Optimization Agent activated after November 17, 2025, no longer uses the activating user's identity; older installations can switch to an agent identity but can't switch back.

My rule of thumb: if an agent still runs as a person, migrate it. You can't do a clean access review on a human account that also does an agent's work.

## What permissions does the Phishing Triage Agent get?

The Phishing Triage Agent gets read access to security data and to emails linked to alerts, plus the right to manage alerts. It doesn't get read access to every mailbox.

Microsoft lists these permissions:

| Permission | Access |
|---|---|
| Security data basics | Read |
| Alerts | Manage |
| Security Copilot | Read |
| Email & collaboration metadata | Read |
| Email & collaboration content: Emails associated with alerts | Read |

The agent's autonomy is narrow on purpose. If a user-reported message is a false alarm, the agent classifies it as a false positive and resolves the alert. If it's malicious, it's classified as a true positive and the incident stays open for an analyst. The agent closes noise; humans own remediation.

Setup requires Security Copilot with provisioned Security Compute Units, Microsoft Defender for Office 365 Plan 2, unified RBAC for Defender for Office 365, **Monitor reported messages in Outlook** turned on, and the alert policy **Email reported by user as malware or phish**. Managing the agent (set up, pause, remove, manage the agent identity) requires Security Administrator in Microsoft Entra ID. Disable the built-in **Auto-Resolve - Email reported by user as malware or phish** tuning rule and any custom rule that resolves this alert, because the agent skips alerts already resolved by alert tuning. For what each agent does, see [Security Copilot Agents: What They Do and Which to Start With](https://www.m365.fm/community/u/mirko-p/blog/security-copilot-agents-what-they-do-and-where-to-start/).

## How do you keep agents from making high-impact changes alone?

Keep Microsoft's built-in approval gates, as the Conditional Access Optimization Agent shows.

- By default, the agent can't create new policies, even in report-only mode. You can allow report-only policy creation.
- All new policies the agent suggests are created in report-only mode, and an administrator must approve a new policy before it's turned on.
- The agent doesn't change existing policies unless an administrator explicitly approves the suggestion.
- Its agent identity gets permissions automatically, mostly read permissions such as `Policy.Read.All`, `User.Read.All` and `AuditLog.Read.All`, plus `Policy.Create.ConditionalAccessRO` for report-only policies. As with all Microsoft Entra agents, these can't be changed or removed.

Activating the agent the first time requires Security Administrator. Microsoft names Conditional Access Administrator as the least-privileged role to use it, with Security Copilot access assigned. Security Reader and Global Reader can view suggestions but can't act on them. That split is useful: give most of the SOC read-only access, and keep approval with the few people who own identity policy. Report-only mode is explained in [What Is Conditional Access in Microsoft 365?](https://www.m365.fm/community/u/mirko-p/blog/what-is-conditional-access-microsoft-365/).

My recommendation: decide autonomy per workflow, not per product. Closing benign phishing reports is low impact; enforcing a Conditional Access policy can lock out a department.

## How do you govern agent feedback?

Review it like a change to a detection rule: feedback changes how the agent behaves in your tenant.

When Owners or Contributors give feedback, Microsoft says the agent takes it into account in its operations and stores it in the agent's memory. You can open **Manage memory** from the agent page and remove an entry with **Reject feedback**. In the Phishing Triage Agent, feedback teaches the agent only when the analyst selects **Use this feedback to teach the agent**, each alert accepts feedback once, and rejecting feedback requires Security Administrator.

Two risks follow: one careless override can teach the agent to trust a sender it shouldn't, and patterns from one shift or one analyst can become the agent's default. My recommendation: name one owner who reviews teaching feedback weekly and rejects entries that widen trust without a ticket or reason.

## Which controls should you check before turning agents on?

Check identity, roles, scope, cost and exit before the first run.

1. **Identity:** agent identity selected, not a personal admin account.
2. **Platform roles:** Security Copilot Owner and Contributor are platform roles, not Entra roles, and give no access to security data by themselves. Assign them through security groups.
3. **Approvers:** only named owners can approve policy changes.
4. **Monitoring:** someone reviews the agent's page, its Performance metrics and the Entra logs.
5. **Cost:** agents consume SCUs; a Conditional Access agent run averages less than one SCU. Provisioned SCUs are billed monthly even when no agent runs.
6. **Exit plan:** know pause versus remove. Removing the Phishing Triage Agent deletes stored feedback. Removing the Conditional Access agent deletes its activity, suggestions and metrics, while policies it created stay. A started Conditional Access agent run can't be stopped.

For the wider identity picture, including sponsors and lifecycle for agents, see [Agent 365 and Entra Agent ID Explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) and the [Microsoft Security Copilot](https://www.m365.fm/entity/microsoft-security-copilot/) entity page.

My rule of thumb: an agent earns more autonomy when its override rate is low and stable over several weeks, not when a demo looks good.

## Sources

- https://learn.microsoft.com/en-us/security-copilot/agents-overview
- https://learn.microsoft.com/security-copilot/agents-manage
- https://learn.microsoft.com/copilot/security/authentication
- https://learn.microsoft.com/en-us/defender-xdr/phishing-triage-agent
- https://learn.microsoft.com/en-us/entra/security-copilot/conditional-access-agent-optimization
- https://learn.microsoft.com/en-us/entra/security-copilot/conditional-access-agent-optimization-settings
- https://learn.microsoft.com/en-us/entra/security-copilot/entra-agents
- https://learn.microsoft.com/en-us/entra/agent-id/what-are-agent-identities
