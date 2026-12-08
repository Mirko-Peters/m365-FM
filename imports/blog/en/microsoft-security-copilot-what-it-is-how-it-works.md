---
title: "Microsoft Security Copilot: What It Is and How It Works"
summary: "Microsoft Security Copilot is a generative AI assistant that answers security questions from your Defender, Entra, Intune and Purview data and runs agents."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-security-copilot, security-compute-unit, defender, microsoft-entra, intune, purview]
video: "xtT-kfXxri8"
video_title: "Detect Threats 550% Faster with Microsoft Security Copilot"
video_date: 2026-10-20
keypoints:
  - "Microsoft Security Copilot is a generative AI security solution with a standalone portal and embedded experiences in Defender, Entra, Intune and Purview."
  - "Plugins ground each prompt in your logs, alerts, incidents, policies and Microsoft threat intelligence before and after the language model runs."
  - "Security Copilot uses on-behalf-of authentication and doesn't go beyond the access the signed-in user already has."
  - "Microsoft 365 E5 and E7 include 400 Security Compute Units per month for every 1,000 paid user licenses, up to 10,000 SCUs per month."
  - "Agents are not switched on automatically. Each organization has to set up and deploy the agents it wants."
  - "Security Copilot is documented for commercial clouds only and is not designed for GCC, GCC High, DoD or Azure Government."
faq:
  - q: "Is Security Copilot the same as Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot works with documents, mail, chats and meetings for knowledge workers. Security Copilot works with security signals such as incidents, alerts, sign-in logs, device compliance and threat intelligence, and it has its own roles, workspaces and Security Compute Units."
  - q: "Does Security Copilot work with non-Microsoft security tools?"
    a: "Yes, through plugins. Microsoft names third-party services such as ServiceNow and Jamf. The deepest integration is still with Defender XDR, Sentinel, Intune, Entra and Purview, so a mostly non-Microsoft stack gets less value."
  - q: "Do unused Security Compute Units carry over to the next month?"
    a: "No. Microsoft states that SCU allocations included with E5 and E7 reset monthly and don't roll over if unused. Plan regular, scheduled work such as agents and promptbooks so the monthly allocation is actually used."
  - q: "Can I give someone Security Copilot access without making them a Security Administrator?"
    a: "Yes, and Microsoft recommends it. Create a security group and add it to the Copilot owner or contributor role. Those Copilot roles control the platform only, so the person still needs service roles such as Microsoft Sentinel Reader to see the data."
  - q: "Where is Security Copilot data stored?"
    a: "In the location you choose when you create the workspace, and you can't change it later. If data sharing with Microsoft is turned on, prompts and responses may be stored outside that geo, so review the data sharing setting before your first sessions."
---

Microsoft Security Copilot is a generative AI security solution that lets defenders ask questions in plain language and get answers grounded in their own Defender, Sentinel, Entra, Intune and Purview data plus Microsoft threat intelligence. It summarizes incidents, writes KQL queries, analyzes scripts and runs agents that triage alerts, so a small team spends less time on noise.

This guide explains how Security Copilot works, what it can see, what it costs in Security Compute Units and where its limits are.

## What is Microsoft Security Copilot?

Microsoft Security Copilot is an AI layer on top of Microsoft security products, not a new console to replace them. Microsoft defines it as a generative AI-powered solution that helps defenders improve security outcomes "at machine speed and scale."

You use it in two ways:

- **Standalone portal:** a chat experience with sessions, promptbooks and agents.
- **Embedded experiences:** Copilot panes inside products such as Microsoft Defender XDR, Microsoft Entra, Microsoft Intune and Microsoft Purview, where it works in the context of the incident, user or device you have open.

Microsoft lists the main use cases as investigating and remediating threats, building KQL queries, analyzing suspicious scripts, understanding risk and posture, troubleshooting IT issues, managing security policies, writing reports for stakeholders and building agents.

## How does Microsoft Security Copilot work?

Security Copilot grounds every prompt in your data through plugins before it sends the prompt to the language model, then enriches the model's answer with plugin data again before you see it.

The flow Microsoft documents has four steps:

1. A user prompt arrives from the portal or an embedded experience.
2. **Grounding:** plugins add context from event logs, alerts, incidents and policies, and the refined prompt goes to the language model.
3. **Post-processing:** Security Copilot calls plugins again to add contextual information to the response.
4. The answer returns to the user for review.

Plugins are the bridge to data sources. Microsoft plugins cover products such as Defender XDR, Sentinel, Intune and Entra, threat intelligence plugins search Microsoft Defender Threat Intelligence articles and threat analytics reports, and third-party plugins connect services such as ServiceNow and Jamf. This is the practical difference from a public chatbot: the answer is built from your tenant's signals, not from the open internet.

**Promptbooks** are saved series of prompts for repeat tasks. Each prebuilt promptbook asks for a specific input, for example an incident ID, a CVE number, a user principal name or a script snippet, and then runs its prompts in sequence, each building on the last.

## What can Security Copilot see in your tenant?

Security Copilot sees only what the person running the prompt can see. Microsoft states that Security Copilot "doesn't go beyond the access you have" and uses on-behalf-of authentication to reach data through each plugin.

Access works in two layers:

| Layer | What it controls | Example |
|---|---|---|
| Copilot owner / contributor | Access to the Security Copilot platform itself | Who can open the portal and run prompts |
| Service roles (Entra, Defender, Intune, Purview, Sentinel) | Access to the actual security data | Microsoft Sentinel Reader for Sentinel incidents |

Global Administrators, Security Administrators, Intune Administrators and a few other roles inherit Copilot owner access automatically. Microsoft explicitly warns against assigning Security Administrator only for Copilot access. Use a security group in the Copilot role instead.

My rule of thumb: because Copilot follows existing permissions, it doesn't expose new data, but it makes overshared data much easier to find. Clean up permissions first. The [Purview oversharing assessment](https://www.m365.fm/community/u/mirko-p/blog/purview-oversharing-assessment-sharepoint-report/) is a good starting point.

On privacy, Microsoft states that customer data isn't shared with OpenAI or used to train the Azure OpenAI foundation models. Data is stored in the location you pick when creating the workspace; for the default workspace that Microsoft creates for E5 and E7 tenants, your Microsoft Entra geography is preselected. Data sharing with Microsoft is on by default for manually onboarded tenants, while the auto-provisioned E5 and E7 setup starts with the human-review data sharing options turned off. Session data is deleted after 180 days of inactivity, and customer data is deleted within 180 days after you delete all provisioned capacity.

## How much does Microsoft Security Copilot cost?

Security Copilot runs on Security Compute Units (SCUs), the capacity unit it consumes for prompts and agents, and Microsoft 365 E5 and E7 tenants get a monthly allocation at no additional cost.

| License situation | What you get |
|---|---|
| Microsoft 365 E5 or E7 | 400 SCUs per month per 1,000 paid user licenses, up to 10,000 SCUs per month |
| 400 E5 user licenses | 160 SCUs per month |
| 4,000 E5 user licenses | 1,600 SCUs per month |
| No E5 or E7 | Provision SCUs yourself through manual onboarding |

The allocation scales with license count, including tenants under 1,000 users, and it resets monthly without rollover. For E5 and E7 tenants, Microsoft provisions Security Copilot automatically: no Azure setup or consent flows are required. Microsoft states that usage beyond the allocation will be throttled at a future date and that customers will get 30 days' notice before a pay-as-you-go option for extra SCUs becomes available.

## Which agents does Security Copilot include?

Security Copilot agents handle specific, repetitive jobs inside the security products. Examples include the Phishing Triage Agent in Defender, which classifies user-reported emails and resolves only false positives, the Conditional Access Optimization Agent in Entra and the Vulnerability Remediation Agent in Intune (in preview).

Agents are not enabled automatically, even with E5. Your organization has to set up and deploy each agent in the standalone or embedded experience. True positives stay open for an analyst, so a human still makes the call. If Conditional Access is your first target, read [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/) to check your baseline before an agent suggests changes.

## Who is Microsoft Security Copilot for?

Security Copilot is the best fit for teams that already run most of their security on Microsoft: Defender, Entra, Intune, Purview and Sentinel. In my view, small IT teams and MSPs gain the most, because one person can ask "which devices are out of compliance and why" instead of filtering several consoles.

Limits to plan for:

- **Commercial clouds only.** Microsoft states it is not designed for GCC, GCC High, DoD or Azure Government.
- **Verify the output.** Microsoft's own guidance for promptbooks is to review whether responses are accurate before acting.
- **Alert quality still matters.** Copilot summarizes noise faster, but only tuning your rules removes it. See [how to reduce false positive alert storms in Defender XDR and Sentinel](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/).

My recommendation: if you have E5, check that Security Copilot has been rolled out in your tenant, put your security staff into a Copilot role through a group, run the prebuilt incident and user analysis promptbooks for two weeks, and only then deploy your first agent.

## Sources

- [What is Microsoft Security Copilot? (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/microsoft-security-copilot)
- [Security Copilot inclusion in Microsoft 365 E5 and E7 (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/security-copilot-inclusion)
- [Privacy and data security in Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/privacy-data-security)
- [Understand authentication in Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/authentication)
- [Auto provisioned for Microsoft 365 E5 and E7 customers (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/auto-provisioning-security-copilot)
- [Use promptbooks in Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/using-promptbooks)
- [Phishing Triage Agent in Microsoft Defender (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/phishing-triage-agent)
- [Get started with Microsoft Security Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/security/get-started-security-copilot)
