---
title: "Security Copilot Agents: What They Do and Which to Start With"
summary: "Security Copilot agents triage phishing, tune Conditional Access and rank vulnerabilities on their own. What each agent does, what it needs and where to start."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [microsoft-security-copilot, security-operations-center, autonomous-agent, defender-for-office-365, conditional-access, security-compute-unit]
video: pv0a4V8hRr8
video_title: "Microsoft Security Copilot: The Rise of Autonomous SOC Agents"
video_date: 2026-10-26
keypoints:
  - "Security Copilot agents are AI agents in Defender, Entra, Intune and Purview that run on a schedule, on new alerts or on demand, and consume SCUs."
  - "The Phishing Triage Agent classifies user-reported phishing alerts and resolves only false positives. True positives stay open for an analyst."
  - "New policies suggested by the Conditional Access Optimization Agent are created in report-only mode. Existing policies change only after admin approval."
  - "The Vulnerability Remediation Agent in Intune ranks CVEs and gives step-by-step remediation guidance. It does not deploy patches itself."
  - "Microsoft-built agents can run under their own Microsoft Entra agent identity instead of a user account."
  - "Security Copilot is included with Microsoft 365 E5 or E7, but it must be rolled out in the tenant before agents can run."
faq:
  - q: "Can I stop a Security Copilot agent run once it has started?"
    a: "Not for every agent. Microsoft documents that after the Conditional Access Optimization Agent or the Vulnerability Remediation Agent starts a run, you can't stop or pause it. Plan the first runs at a time when someone can review the output."
  - q: "Does the Phishing Triage Agent work if I auto-resolve user-reported emails?"
    a: "No. Microsoft asks you to disable the built-in Auto-Resolve rule for 'Email reported by user as malware or phish' and any custom tuning rules that resolve that alert. The agent doesn't triage alerts that alert tuning has already resolved."
  - q: "Do Security Copilot agents work in government clouds?"
    a: "Security Copilot is documented for commercial cloud customers only and isn't designed for US government clouds. The Vulnerability Remediation Agent page states the same: public cloud only."
  - q: "Can I build my own Security Copilot agent?"
    a: "Yes. You can describe an agent in natural language, configure it in the agent builder, upload a YAML manifest or use MCP tools in an IDE. Copilot contributors publish at user scope, Copilot owners at workspace scope."
  - q: "Does an agent learn from every analyst comment?"
    a: "For the Phishing Triage Agent, feedback is stored for audit only unless the analyst selects 'Use this feedback to teach the agent'. You can give feedback once per alert, and it only teaches true positive or false positive classification."
---

Security Copilot agents are AI agents inside Microsoft Defender, Entra, Intune and Purview that do recurring SOC work on their own: they triage alerts, review Conditional Access policies and rank vulnerabilities, then hand their verdicts with reasons to an analyst. Start with the Phishing Triage Agent if user-reported emails fill your queue.

This guide covers what each agent is allowed to change, what it needs to run and where a human still decides.

## What are Security Copilot agents?

A Security Copilot agent is an AI agent that runs automatically at set intervals, on new alerts or manually, and learns from analyst feedback. Microsoft states that agents use Security Compute Units (SCUs) like other Security Copilot features and need no special training or extra licensing beyond the product prerequisites.

Two identity options exist. A Microsoft-built agent can run under its own agent identity in Microsoft Entra Agent ID, or it can connect to an existing user account and inherit that person's access while it's active. An administrator sets the permissions during setup. If you're new to agent identities, see [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## Which Security Copilot agents does Microsoft provide?

Microsoft groups its agents by product. The table shows five of them and what each one can change. The first three matter most for a typical SOC.

| Agent | Product | What it does | Can it change things? | Key prerequisite |
|---|---|---|---|---|
| Phishing Triage Agent | Defender | Classifies user-reported phishing alerts | Resolves false positives only | Defender for Office 365 Plan 2 |
| Conditional Access Optimization Agent | Entra | Finds gaps and overlaps in Conditional Access | New policies in report-only mode; existing ones only after approval | Microsoft Entra ID P1 |
| Vulnerability Remediation Agent (preview) | Intune | Ranks CVEs on managed devices | No, gives remediation steps | Intune Plan 1 and Defender Vulnerability Management |
| Triage Agent (preview) | Purview Insider Risk Management | Sorts alerts into four categories | No | Insider Risk Management |
| Threat Intelligence Briefing Agent | Defender | Builds regular threat intel briefings | No | Threat Intelligence plugins |

All of them require Security Copilot with provisioned SCUs. Microsoft adds new agents regularly. More are available in the Security Store, and you can also build your own.

## How does the Phishing Triage Agent decide?

The Phishing Triage Agent triggers when a user reports a suspicious email and an alert of type "Email reported by user as malware or phish" is created. If it judges the alert a false alarm, it classifies it as a false positive and resolves it. If it judges it malicious, it marks it as a true positive and leaves the incident open for an analyst.

Every verdict comes with a plain-language explanation and a graphical view of the decision workflow, reached through **See full agent workflow**. Analysts can correct the agent in natural language. That correction becomes a lesson in the agent's memory only when the analyst selects **Use this feedback to teach the agent**.

Setup details that trip people up: the alert policy must be on, **Monitor reported messages in Outlook** must be enabled, and the built-in auto-resolve rule for that alert must be turned off. Managing the agent requires the Security Administrator role in Microsoft Entra ID. Microsoft also describes a broader Security Alert Triage Agent, the same agent extended to cloud and identity alerts, which is in preview.

## What does the Conditional Access Optimization Agent check?

The Conditional Access Optimization Agent scans your Conditional Access policies for gaps, overlap and misconfiguration. It checks MFA coverage, device-based controls such as compliance and app protection, and blocking of legacy authentication and device code flow. It also looks at new users, applications and agent identities from the last 24 hours.

It can run automatically every 24 hours and review up to 300 users and 150 applications per run. Every new policy it suggests is created in report-only mode, and it doesn't touch existing policies unless an administrator approves the suggestion. Security Readers can view suggestions; Conditional Access Administrators and Security Administrators can act on them.

My rule of thumb: treat its report-only policies exactly like your own. Let them collect sign-in data for a while before you switch them on. Our guide to [Conditional Access](https://www.m365.fm/entity/conditional-access/) covers the basics.

## Does the Vulnerability Remediation Agent patch devices?

No. The Vulnerability Remediation Agent in Intune uses Defender Vulnerability Management data to find CVEs on managed devices, ranks them and adds step-by-step instructions for fixing them in Intune. Marking a suggestion as applied only records it for tracking.

It's in public preview, covers Windows and apps in Intune, needs Intune Plan 1 plus Defender Vulnerability Management (through Defender for Endpoint P2 or the standalone product) and runs under its own agentic identity. Runs stay disabled until you delegate permissions in the Microsoft Entra and Defender admin centers and pass the **Run Readiness Check**. Before you rely on it, clean up the basics from [common Defender and Intune misconfigurations](https://www.m365.fm/community/u/mirko-p/blog/defender-and-intune-common-misconfigurations-to-check/), because its rankings are only as good as your device data.

## What do you need before turning on Security Copilot agents?

You need Security Copilot rolled out in your tenant and SCUs available. Microsoft states that Security Copilot is included with Microsoft 365 E5 or E7, but eligibility alone doesn't enable access. Other customers must provision [Security Compute Units](https://www.m365.fm/entity/security-compute-unit/) through manual onboarding.

On top of that, each agent has its own license and role prerequisites (see the table). The Phishing Triage Agent starts consuming the workspace's SCUs once its trial period ends, so watch usage in the first weeks.

## Which Security Copilot agent should you start with?

My recommendation: start with the Phishing Triage Agent. User-reported emails are high in volume, the agent can only close false positives, and every verdict is explained and reviewable. That's the lowest-risk way to see whether its reasoning matches your analysts.

Add the Conditional Access Optimization Agent next, because report-only mode keeps it harmless until you approve. Hold the preview agents for a test tenant or a pilot group. Whatever you turn on, decide who reviews the agent's activity each week and who is allowed to teach it.

## Sources

- https://learn.microsoft.com/en-us/copilot/security/agents-overview
- https://learn.microsoft.com/en-us/copilot/security/discover-agents
- https://learn.microsoft.com/en-us/defender-xdr/security-copilot-agents-defender
- https://learn.microsoft.com/en-us/defender-xdr/phishing-triage-agent
- https://learn.microsoft.com/en-us/entra/security-copilot/entra-agents
- https://learn.microsoft.com/en-us/entra/security-copilot/conditional-access-agent-optimization
- https://learn.microsoft.com/en-us/intune/copilot/agents/
- https://learn.microsoft.com/en-us/intune/copilot/agents/vulnerability-remediation-agent
- https://learn.microsoft.com/en-us/purview/copilot-in-purview-agents
- https://learn.microsoft.com/en-us/copilot/security/developer/custom-agent-overview
- https://learn.microsoft.com/en-us/copilot/security/get-started-security-copilot
