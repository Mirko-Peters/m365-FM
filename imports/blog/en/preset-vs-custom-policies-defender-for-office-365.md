---
title: "Preset vs Custom Policies in Defender for Office 365: How to Pick"
summary: "Preset vs custom policies in Defender for Office 365: start with the Standard preset, use custom policies only for documented needs, and check precedence."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [defender-for-office-365, exchange-online-protection, business-email-compromise, phishing]
video: ftn9fVsLubM
video_title: "Defender for Office 365: Plan 1 vs Plan 2 Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft recommends starting with the Standard preset security policy for all users unless a compelling business need says otherwise."
  - "Settings in the Standard and Strict presets cannot be edited. You choose recipients, impersonation-protected users and domains, and trusted senders."
  - "Preset settings are maintained by the service and update automatically when Microsoft's recommended values change. Custom policies stay where you left them."
  - "Only the first matching policy of each type applies to a recipient: Strict, then Standard, then evaluation policies, then custom policies, then Built-in protection and defaults."
  - "Users who should get a custom threat policy must be kept out of the Standard and Strict presets, because the preset always wins."
  - "Defender for Office 365 licenses are needed for every user who accesses a mailbox that benefits from its protections, including shared mailboxes."
faq:
  - q: "Can I add a custom anti-phishing policy on top of the Standard preset for the same users?"
    a: "No, not in the sense of combining them. Microsoft applies only the first matching policy of each type and never merges settings. If the users are in the Standard preset, the preset applies and your custom policy does nothing for them. Remove them from the preset scope or add them as exceptions there."
  - q: "Do preset security policies need Defender for Office 365 licenses?"
    a: "The anti-spam, anti-malware and anti-phishing parts work on Exchange Online Protection alone. Safe Links, Safe Attachments and impersonation protection in the presets are Defender for Office 365 features, and the service description requires licenses for users whose mailboxes benefit from them."
  - q: "How do I see whether someone changed a custom policy to weaker settings?"
    a: "Open the Configuration drift analysis and history tab in configuration analyzer. It shows who changed which setting, the old and new value, and whether security increased or decreased compared to Standard or Strict. It goes back 90 days and needs unified auditing to be turned on."
  - q: "Which settings stay outside preset security policies?"
    a: "Outbound spam policies, the default connection filter policy with the IP Allow List and IP Block List, the global switch for Safe Attachments in SharePoint, OneDrive and Teams, and Safe Documents. You configure these independently, whatever strategy you pick."
---

Preset vs custom policies in Defender for Office 365 comes down to one trade: presets give you Microsoft-maintained settings you cannot edit, custom policies give you full control that you must maintain yourself. Microsoft recommends the Standard preset for all users by default, with custom policies only where a business requirement needs a setting the presets don't offer.

The two models can also collide: a user covered by a preset never reaches your custom policy of the same type. This guide covers when custom is justified, why custom policies seem to do nothing, and how to run both side by side.

## What is the difference between preset and custom policies?

A preset security policy is a bundle of anti-spam, anti-malware, anti-phishing, Safe Links and Safe Attachments policies with fixed, recommended values. A custom threat policy is a policy of one type where you set every value yourself.

Microsoft Learn describes custom threat policies as "infinitely configurable", while virtually all preset settings are not configurable. In Standard and Strict you decide only three things: who gets the policy, which users and domains get impersonation protection, and which senders are trusted. Everything else is fixed.

| Question | Standard or Strict preset | Custom threat policy |
|---|---|---|
| Who sets the values? | Microsoft, based on datacenter observations | You |
| Updates when recommendations change? | Yes, automatically | No, stays as configured |
| Precedence | Strict first, Standard second | Below presets and evaluation policies |
| Can change junk vs. quarantine, safety tips, quarantine policy? | No | Yes |
| Country or language blocking in anti-spam | Not configured | Yes |
| Ongoing review effort | Scope and exceptions only | Every setting |

Safe Links, Safe Attachments and impersonation protection in either model require Defender for Office 365. Without it, only the Exchange Online Protection parts apply.

## When should you use custom policies in Defender for Office 365?

Use a custom policy only when users need a setting the presets don't allow. Microsoft's deployment guide lists three business requirements:

- Users need settings that differ from the preset values, for example junk instead of quarantine, no safety tips, or notifications to custom recipients.
- Users need settings that presets don't configure at all, such as blocking mail from specific countries or languages in anti-spam policies.
- Users need a different quarantine experience than the quarantine policies the presets use.

The guide says that without a compelling business need, you should start with the Standard preset for all users, and that preset policies "are automatically updated to match the threats of the security landscape". The step-by-step guide on presets adds that settings are automatically updated for accounts assigned to Standard or Strict when a best practice changes or new controls are added.

My rule of thumb: "I would set it differently" is not a business requirement. If you can't name the mail flow or the team that breaks under the preset, stay with the preset.

Before you build a custom policy because Standard feels too lenient for a group, check whether the Strict preset already covers the need. Strict is Microsoft's more aggressive profile for high-value targets, and it is also maintained for you. My recommendation: put executives, payment approvers, HR and IT admins in Strict instead of a hand-built "strict" custom policy.

## Why is my custom policy not applied?

Usually because a preset reached the user first. Microsoft applies only the first matching policy of each type to a recipient and never merges settings from several policies.

The order is:

1. Strict preset security policy.
2. Standard preset security policy.
3. Defender for Office 365 evaluation policies.
4. Custom policies, ordered by their priority value (0 is highest).
5. Built-in protection and the default anti-malware, anti-spam and anti-phishing policies.

A typical failure: Standard is turned on for all recipients early in a project. Months later someone builds a stricter custom anti-phishing policy for finance. The portal shows it as on and correctly scoped, but finance never reaches it, because Standard claimed them first.

Microsoft Learn's guidance for avoiding overlap: make recipients who should get a custom policy exceptions in the Standard preset (and recipients who should get Standard exceptions in Strict). Assign fewer users to higher-priority policies, and give those policies stricter or more specialized settings.

## How do you check which policy really protects a user?

Compare scopes first, then use configuration analyzer. List who is included and excluded in Strict and Standard, then compare that list with the recipients of every custom policy. Any overlap means the preset wins.

Configuration analyzer is in the Microsoft Defender portal under **Email & collaboration** > **Policies & rules** > **Threat policies** > **Configuration analyzer**. It finds threat policies whose settings are less secure than Standard or Strict. Its **Configuration drift analysis and history** tab tracks who changed which setting and whether the change increased or decreased security, for up to 90 days. Unified auditing must be on for drift analysis. Microsoft recommends running it periodically if you use custom policies.

My recommendation: after any policy change, pick two or three real users the change is meant for and confirm that no preset scope includes them and that the intended custom policy is the highest-priority match for them.

## Do all users need a Defender for Office 365 license?

Every user who accesses a mailbox that benefits from Defender for Office 365 protections needs a license, according to the Microsoft Defender service description. That includes shared mailboxes that benefit from the protections. If Safe Attachments for SharePoint, OneDrive or Teams is on, all users of those services need licenses, and so does any user of Microsoft 365 apps or Teams when Safe Links is enabled.

In tenants with any number of Defender for Office 365 licenses, Built-in protection applies basic Safe Links and Safe Attachments to everyone not covered by another policy. Microsoft still recommends buying enough licenses so that protection continues for all users. My advice: before tuning anything, list which plan each group holds. Contractors and new hires are where licenses drift first, and you can't scope a policy to protect a user who was never licensed for it. For the plan differences themselves, see [what EOP covers on its own](https://www.m365.fm/community/u/mirko-p/blog/what-is-exchange-online-protection-eop-explained/).

## How do you combine preset and custom policies?

1. Licensing inventory: which users hold Plan 1, Plan 2 or no Defender for Office 365 at all.
2. Standard preset for all recipients.
3. Strict preset for priority accounts, excluded from Standard or covered by precedence.
4. Custom policies only for documented needs, each with a reason, owner and review date.
5. Configuration analyzer and drift history on a fixed schedule.

If a Safe Links result looks wrong after this, the [Safe Links rewriting guide](https://www.m365.fm/community/u/mirko-p/blog/safe-links-urls-not-rewritten-or-rewritten-despite-exclusion/) explains which setting really decides. For the bigger picture, see [Defender for Office 365](https://www.m365.fm/entity/defender-for-office-365/) and [business email compromise](https://www.m365.fm/entity/business-email-compromise/).

## Sources

- [Recommendations for Defender for Office 365 deployment (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/mdo-deployment-guide)
- [Preset security policies in cloud organizations (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/preset-security-policies)
- [Order and precedence of email protection (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/how-policies-and-protections-are-combined)
- [Set up steps for the Standard or Strict preset security policies (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/step-by-step-guides/ensuring-you-always-have-the-optimal-security-controls-with-preset-security-policies)
- [Configuration analyzer for protection policies (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/configuration-analyzer-for-security-policies)
- [Recommended email and collaboration threat policy settings (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-office-365/recommended-settings-for-eop-and-office365)
- [Microsoft Defender service description (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description)
