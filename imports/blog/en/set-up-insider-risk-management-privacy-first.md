---
title: "Set Up Insider Risk Management: A Privacy-First Purview Guide"
summary: "Set up Insider Risk Management in Purview with privacy first: stakeholders, separated role groups, pseudonymized names, one template per risk, clean triage."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [insider-risk-management, purview, pseudonymization, role-based-access-control, administrative-units, gdpr]
video: E6B6RPmJ6Y4
video_title: "Microsoft Purview: Why Most Insider Risk Programs Fail"
video_date: 2026-12-01
keypoints:
  - "Microsoft lists six setup steps for Insider Risk Management. Permissions, the audit log, settings and the first policy are required, analytics is optional and policy prerequisites are recommended."
  - "Insider Risk Management Admins can configure policies and settings but can't open alerts or cases. Investigators can investigate alerts and cases but can't configure policies."
  - "Users are pseudonymized by default. The Privacy setting is a single choice that applies to all users with current and past policy matches and to all policies."
  - "All global indicators are disabled by default, so no policy can detect an activity until an admin opts in to that indicator."
  - "A policy doesn't evaluate a user until a triggering event occurs, such as a resignation date from the HR connector or a Microsoft Entra account deletion."
  - "The Insider Risk Management audit log records actions on policies, alerts, cases and settings and keeps entries for 180 days."
faq:
  - q: "Can Global Administrators see insider risk alerts?"
    a: "Not by default. Microsoft Learn says Global Administrators get the same solution permissions as the Insider Risk Management Admins role group, which can configure policies and settings but can't access alerts or cases. Keep it that way and assign the narrow role groups instead."
  - q: "Is pseudonymized insider risk data anonymous under GDPR?"
    a: "No. Pseudonymization replaces names with an identifier such as AnonIS8-988, but the link to the person still exists, so the data stays personal data. Describe the feature as a safeguard that limits who sees identities, never as anonymous monitoring."
  - q: "Are usernames hidden everywhere when anonymization is on?"
    a: "Not everywhere. Microsoft Learn notes that names in activity metadata and in Content explorer files aren't anonymized, the Triage Agent dashboard shows names for prioritized alerts, and alerts exported through the API or to eDiscovery show usernames. CSV exports from alerts and cases keep the pseudonyms."
  - q: "How long until the first insider risk alerts appear?"
    a: "Microsoft Learn says you start receiving alerts from activity indicators after about 24 hours. Role group permissions can take up to 30 minutes to apply, and analytics insights can take up to 48 hours."
  - q: "Can I limit analysts to one country or subsidiary?"
    a: "Yes. Assign administrative units to role group members and they become restricted administrators who only see scoped alerts, cases and policies. Add users to the admin unit directly, because alerts for users added through security or distribution groups are visible only to unrestricted administrators."
---

To set up Insider Risk Management in Microsoft Purview, assign permissions, confirm the audit log, configure policy prerequisites and settings, then create your first policy. To keep your employees' trust, decide who sees what before that first policy: bring HR, Legal, Privacy and the works council in early, split the role groups, keep usernames pseudonymized, and start with one policy template per clearly named risk.

Programs rarely fail in the wizard. They fail on trust. Below is Microsoft's setup order with the privacy decision at each step.

## What are the steps to set up Insider Risk Management?

You need a supported subscription, the Microsoft 365 audit log, the right role groups and, for most departure scenarios, an HR data source. Microsoft Learn lists six setup steps:

1. Assign permissions (required)
2. Enable the Microsoft 365 audit log (required)
3. Enable insider risk analytics (optional)
4. Configure prerequisites for policies, such as the HR connector, DLP policies, priority user groups and Defender for Endpoint (recommended)
5. Configure insider risk settings (required)
6. Create a policy (required)

The setup page asks you to verify a supported subscription and assign licenses, and points to Microsoft 365 Enterprise E5 or an E5 trial if you have neither. Some indicators require the pay-as-you-go billing model. The Usage center in the Microsoft Purview portal tracks that usage. The audit log, the activity source for Insider Risk Management, is on by default for Microsoft 365 organizations. Confirm it anyway.

## Who should be involved in an insider risk program?

Microsoft's planning guidance names IT, compliance, privacy, security, human resources and legal as stakeholders for planning and the alert workflow.

In Germany and much of the EU, add the works council (Betriebsrat) and the data protection officer. This is practice, not product documentation. My recommendation: write a two-page charter before go-live. It sets out the purpose (protecting sensitive data, not measuring productivity), the scope (which users, data and signals), what the program will never be used for, and who decides when an alert becomes a case. If your works agreement promises something, the tenant has to enforce it.

## How do Insider Risk Management role groups separate duties?

Role group separation is your strongest privacy control: no single person both shapes the rules and reads the results. Microsoft documents six role groups:

| Role group | Configure policies and settings | Investigate alerts and cases | View and export audit log | Approve forensic evidence |
|---|---|---|---|---|
| Insider Risk Management | Yes | Yes | Yes | Yes |
| Insider Risk Management Admins | Yes | No | No | No |
| Insider Risk Management Analysts | No | Yes | No | No |
| Insider Risk Management Investigators | No | Yes (plus forensic evidence and Content explorer) | No | No |
| Insider Risk Management Auditors | No | No | Yes | No |
| Insider Risk Management Approvers | No | No | No | Yes |

The broad *Insider Risk Management* group can do everything. Treat it as a master key for very few people.

**Administrative units** narrow the scope further. When you assign admin units to role group members, they become restricted administrators with limited access to settings, policies and user data. Add users to admin units directly: alerts for users added through security or distribution groups are visible only to unrestricted administrators.

My rule of thumb: put the Auditors role outside IT and security, for example in internal audit. The audit log records actions on policies, cases, alerts, settings and users, and it keeps entries for 180 days. Export it on a schedule if your works agreement asks for longer evidence.

## How does pseudonymization work in Insider Risk Management?

Pseudonymization replaces usernames with a generated identifier. Microsoft's example shows "Grace Taylor" as "AnonIS8-988" across the Insider Risk Management experience. Users are pseudonymized by default.

You control it in the Purview portal under **Settings** > **Insider Risk Management** > **Privacy**, with two options: show anonymized versions of usernames, or don't. The choice applies to all users with current and past policy matches and to all policies. Microsoft Learn documents no per-role option, so switching it off shows names to everyone who can open alerts and cases.

Know the documented gaps before promising anything:

- Names inside activity metadata and in Content explorer files aren't anonymized.
- The Triage Agent dashboard shows usernames in prioritized alerts, and usernames appear when you add users to policies.
- User profile information isn't available in alert and case details.
- With anonymization on, you can't use the data risk graph.
- Alerts exported through the API or to eDiscovery show usernames. CSV exports from alerts and cases keep the pseudonyms.

Leave it on from day one. Turning it on after months of real names protects nothing analysts have already seen.

## Which policy template should you start with?

Start with one template that answers one risk you can state in a sentence. Microsoft currently lists twelve templates, including *Data theft by departing users*, *Data leaks*, *Data leaks by priority users*, *Security policy violations*, *Risky AI usage* and *Risky browser usage (preview)*.

Two design facts work in favor of privacy:

- **Indicators are opt-in.** All global indicators are disabled by default. A policy can only use indicators switched on in settings, and picks a subset of those.
- **Triggers gate monitoring.** A policy doesn't evaluate a user until a triggering event occurs. For departing users that's a resignation or termination date from the HR connector, or a Microsoft Entra account deletion.

The trigger makes the departure policy proportionate by design. It scores activity around a documented departure, not across someone's entire employment. If HR sends a weekly batch, alerts can arrive after the person has left. Check feed frequency and ID matching with HR first. For auditing that policy, see [audit insider risk policies for departing user data theft](https://www.m365.fm/community/u/mirko-p/blog/audit-insider-risk-policies-departing-user-data-theft/). For AI prompts, the [Risky AI usage setup for Copilot](https://www.m365.fm/community/u/mirko-p/blog/insider-risk-management-copilot-risky-ai-usage/) covers the prerequisites.

## How should analysts triage insider risk alerts?

New alerts get the status *Needs review*. Reviewers evaluate them and either dismiss them or escalate them to a case. Treat severity as reading order, not proof of intent.

My triage rules:

- Analysts work the queue with pseudonyms: what happened, which files, how unusual. Nobody needs a name yet.
- Correlate signals before you escalate. A single USB copy means little. A download, a rename and an external upload in a short window, near a recorded resignation, is worth a human look.
- Only investigators open cases, and the charter defines when HR or Legal joins.
- Dismissed alerts concern people who did nothing wrong. Agree retention for alert and case data in the DPIA and the works agreement, and make sure the tenant matches.

Pilot with a small group and default thresholds before tuning. For classifiers and retention basics, see [Insider Risk Management basics with trainable classifiers and retention](https://www.m365.fm/community/u/mirko-p/blog/purview-insider-risk-trainable-classifiers-retention-basics/).

## Related

- [Insider Risk Management](https://www.m365.fm/entity/insider-risk-management/)
- [Pseudonymization](https://www.m365.fm/entity/pseudonymization/)

## Sources

- [Get started with insider risk management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-configure)
- [Plan for insider risk management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-plan)
- [Learn about insider risk management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management)
- [Insider risk management permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-permissions)
- [Privacy settings for insider risk management (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-settings-privacy)
- [Insider risk management settings (Microsoft Learn)](https://learn.microsoft.com/purview/insider-risk-management-settings)
- [Insider risk management policy templates (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-policy-templates)
- [Insider risk management audit log (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/insider-risk-management-audit-log)
- [Privacy in insider risk solutions (Microsoft Learn)](https://learn.microsoft.com/purview/insider-risk-solution-privacy)
