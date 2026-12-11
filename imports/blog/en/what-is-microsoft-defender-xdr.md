---
title: "What Is Microsoft Defender XDR? Components, Licenses, Setup"
summary: "Microsoft Defender XDR is Microsoft's unified suite that correlates endpoint, identity, email and app signals into incidents. What it includes and who gets it."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [defender, microsoft-defender-for-endpoint, defender-for-office-365, defender-for-identity, microsoft-defender-for-cloud-apps, microsoft-365-e5]
video: 5LZqnhbclUs
video_title: "What is Microsoft Defender XDR? The Complete M365 Security Guide"
video_date: 2026-10-20
keypoints:
  - "Microsoft Defender XDR is a unified pre- and post-breach defense suite across endpoints, identities, email and applications."
  - "Defender XDR groups related alerts from all licensed Defender products into incidents that tell the full story of an attack."
  - "Defender XDR is not a separate purchase: Microsoft 365 E5, Business Premium, Defender for Business and several standalone Defender licenses include portal access."
  - "Automatic attack disruption and threat analytics additionally require Microsoft Defender for Endpoint Plan 2."
  - "Defender XDR turns on automatically when an eligible customer with the required permissions visits the Defender portal at security.microsoft.com."
  - "Advanced hunting gives query access to up to 30 days of raw Defender data by default."
faq:
  - q: "Which browser do I need for the Microsoft Defender portal?"
    a: "Microsoft supports Microsoft Edge or any HTML 5 compliant web browser for the Defender portal at security.microsoft.com. Devices still need to be onboarded to the individual components, such as Defender for Endpoint, before they send signals."
  - q: "Does Defender XDR replace Microsoft Sentinel?"
    a: "No. Defender XDR correlates signals from Microsoft's own security products. Microsoft Sentinel is the SIEM that also ingests third-party and infrastructure logs. Microsoft documents that incidents can contain alerts collected through Sentinel, and advanced hunting can query Sentinel data, so the two work together in the Defender portal."
  - q: "Where is Defender XDR data stored?"
    a: "Microsoft states that Defender XDR stores and processes data in the same location used by Defender for Endpoint. If you don't have Defender for Endpoint, a data center location is selected automatically based on your active Microsoft 365 security services. To change it, you contact Microsoft support through Need help? in the portal."
  - q: "Can I stop attack disruption from containing a critical server?"
    a: "Yes. Microsoft lets you configure exclusions for supported users, devices and IP addresses so that critical assets are not contained automatically. Keep the exclusion list short, because every excluded asset is one an attacker can keep using during an attack."
  - q: "Are Defender for Office 365 features available in every datacenter region?"
    a: "Not yet. Microsoft lists Norway, South Africa, United Arab Emirates, Sweden and Singapore as Office 365 datacenter locations where the Defender for Office 365 integration into the unified Defender features is currently not available. Check this before you plan cross-product investigations there."
---

Microsoft Defender XDR is Microsoft's extended detection and response suite that combines signals from endpoints, identities, email and cloud apps into one incident view in the Microsoft Defender portal. It is not a separate product you buy: it activates on top of Defender services you already license, such as Microsoft 365 E5 or Business Premium.

In short: Defender XDR turns separate alerts from Defender products into correlated incidents, and it only sees what you license and onboard. The video behind this article compares it to security guards who finally talk to each other. This article covers what Defender XDR includes, which licenses enable which parts, and the setup mistakes that leave it half-working.

## What does XDR stand for in Microsoft Defender XDR?

Microsoft defines Defender XDR as "a unified pre- and post-breach enterprise defense suite that natively coordinates detection, prevention, investigation, and response across endpoints, identities, email, and applications."

XDR stands for extended detection and response. The "extended" part means the suite looks beyond devices. An alert is a single signal of suspicious activity. An **incident** is a container of related alerts that tells the full story of an attack. Defender XDR's correlation engine builds those incidents automatically, so a phishing email, a risky sign-in and a strange process on a laptop show up as one case instead of three tickets in three consoles.

## Which products feed into Defender XDR?

Defender XDR correlates signals only from Microsoft security products you have licensed and provisioned. These five are the components most Microsoft 365 tenants meet first:

| Component | Protects | Typical signal |
|---|---|---|
| [Defender for Endpoint](https://www.m365.fm/entity/microsoft-defender-for-endpoint/) | Devices | Suspicious process, ransomware behavior |
| [Defender for Office 365](https://www.m365.fm/entity/defender-for-office-365/) | Email and collaboration | Phishing link, malicious attachment |
| Defender for Identity | On-premises Active Directory | Credential theft, lateral movement |
| Defender for Cloud Apps | SaaS apps and shadow IT | Mass download, risky OAuth app |
| Defender Vulnerability Management | Device exposure | Missing patch, weak configuration |

Microsoft's overview also lists Defender for Cloud, Microsoft Entra ID Protection, Microsoft Data Loss Prevention, app governance, Microsoft Purview Insider Risk Management and Microsoft Security Exposure Management as sources. For the identity piece in depth, see [Defender for Identity](https://www.m365.fm/entity/defender-for-identity/).

My rule of thumb: Defender XDR is only as good as the weakest component you onboarded. A tenant with Defender for Office 365 but half its laptops missing from Defender for Endpoint will get incidents with holes in the timeline.

## What does Defender XDR do that the single products don't?

It adds four cross-product capabilities to the individual tools:

- **Incidents queue:** related alerts, affected assets and automated remediation actions grouped in one place.
- **Automatic attack disruption:** when high-confidence signals from several workloads point to an attack in progress, Defender contains compromised assets. Documented actions include contain device, isolate device, disable user, revoke user session and contain IP. Affected incidents carry an *Attack Disruption* tag.
- **Self-healing:** Microsoft describes AI-powered automatic actions and playbooks that remediate impacted assets back to a secure state.
- **Advanced hunting:** query-based hunting in guided mode (query builder) or advanced mode with Kusto Query Language (KQL) across up to 30 days of raw Defender data by default. Microsoft documents 90 days of included retention for supported data with an Integrated Security Operations Center (ISOC) license on eligible Defender Suite, Microsoft 365 E5 or E7 plans.

A malicious file found on one endpoint can be removed from email messages and blocked across the suite. That is the "detection in one place protects everywhere" effect the video describes.

## Is Microsoft Defender XDR included in my license?

Defender XDR comes at no additional cost with any qualifying license. Microsoft's prerequisites list includes:

- Microsoft 365 E5 or A5
- Microsoft 365 E3 with the Microsoft Defender Suite add-on or the EMS E5 add-on
- Microsoft 365 A3 with the Microsoft 365 A5 Security add-on
- Microsoft 365 Business Premium and Microsoft Defender for Business
- Office 365 E5 or A5, EMS E5 or A5, Windows 10/11 Enterprise E5 or A5
- Standalone licenses for Defender for Endpoint, Defender for Identity, Defender for Cloud Apps or Defender for Office 365 Plan 2

The catch: **automatic attack disruption and threat analytics require Defender for Endpoint Plan 2.** A license that opens the portal does not automatically give you every XDR feature. See [Microsoft 365 E5](https://www.m365.fm/entity/microsoft-365-e5/) for the plan that bundles everything.

My recommendation: map each license you own to the component it activates before you promise your management "XDR". Users with the Billing admin role or higher can see licenses under **Billing > Licenses** in the Microsoft 365 admin center.

## How do you turn on Microsoft Defender XDR?

You usually don't have to flip a switch. Microsoft states that Defender XDR turns on automatically when an eligible customer with the required permissions visits the Microsoft Defender portal at security.microsoft.com. Otherwise, select any item such as **Incidents & alerts**, **Hunting**, **Action center** or **Threat analytics** to start onboarding.

Common pitfalls:

1. **Wrong role.** Microsoft's prerequisites name at least Security Administrator in Microsoft Entra ID to turn it on. Don't use Global Administrator for daily work.
2. **Data location surprise.** Defender XDR stores data where Defender for Endpoint stores it. If that isn't the location you expect, contact support through **Need help?** before data piles up.
3. **Empty sources.** Turning on XDR doesn't onboard devices or apply email policies. That is still per-component work.

## Where should you start after Defender XDR is on?

Start with email, because Microsoft's preset security policies give you recommended settings without tuning dozens of options. In the Defender portal, go to **Email & collaboration > Policies & rules > Threat policies > Preset Security Policies**. Standard fits most users, Strict is for high-value targets. Neither is assigned to anyone until you turn it on and add users.

Then onboard every device to Defender for Endpoint, review the vulnerability management recommendations, and track progress in [Secure Score](https://www.m365.fm/entity/secure-score/). Once incidents flow, tune noise early: [reducing false positive alert storms](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/) covers that.

Practical tip: roll out one component per sprint. Each component adds signal and also adds alerts your team must learn to read.

## Sources

- https://learn.microsoft.com/en-us/defender-xdr/microsoft-365-defender
- https://learn.microsoft.com/en-us/defender-xdr/prerequisites
- https://learn.microsoft.com/en-us/defender-xdr/m365d-enable
- https://learn.microsoft.com/en-us/defender-xdr/incidents-overview
- https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption
- https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview
- https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-microsoft-defender
- https://learn.microsoft.com/en-us/defender-office-365/preset-security-policies
