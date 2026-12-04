---
title: "What Is Microsoft Purview? Data Security, Governance, Compliance"
summary: "Microsoft Purview is Microsoft's family of solutions to find, protect and govern data: data security, governance and compliance, licenses and where to start."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [purview, sensitivity-labels, dlp, microsoft-information-protection, insider-risk-management, dspm-for-ai]
video: nyk5gG55zYo
video_title: "What is Microsoft Purview? The Ultimate Guide to Data Security"
video_date: 2026-10-20
keypoints:
  - "Microsoft Purview is a family of solutions in three areas: data security, data governance and data compliance, managed in one portal at purview.microsoft.com."
  - "Sensitivity labels, classifiers, connectors and data explorer are shared capabilities that the other solutions reuse."
  - "Microsoft is retiring Unified Catalog and classic Purview data governance and consolidating governance in Microsoft Fabric. Security and compliance are not affected."
  - "Manual labeling, DLP for Exchange, SharePoint and OneDrive, retention policies and Audit Standard come with Microsoft 365 E3 and Business Premium. eDiscovery Standard comes with E3."
  - "Auto-labeling, Endpoint DLP, Teams DLP, Insider Risk Management, Audit Premium and eDiscovery Premium need E5, Microsoft Purview Suite or a matching add-on."
  - "DSPM is the newer posture view. The earlier versions are now called DSPM (classic) and DSPM for AI (classic)."
faq:
  - q: "What is Microsoft Purview?"
    a: "Microsoft Purview is Microsoft's set of solutions to govern, protect and manage data. It covers data security (Information Protection, DLP, Insider Risk Management, DSPM), data governance (Data Map, Unified Catalog) and data compliance (Audit, eDiscovery, Data Lifecycle Management, Records Management, Compliance Manager, Communication Compliance)."
  - q: "Where is the Microsoft Purview portal?"
    a: "The portal is at purview.microsoft.com. It replaced the retired Microsoft Purview compliance portal and the classic governance portal. What you see there depends on your permissions and your licenses."
  - q: "Is Microsoft Purview being retired?"
    a: "No. Only the data governance part is: Unified Catalog and classic Purview data governance (formerly Azure Purview). New data governance accounts can't be created, and existing capabilities stay in maintenance mode through November 12, 2027. Data security and compliance are not affected."
  - q: "Do I need Microsoft 365 E5 for Purview?"
    a: "Not for the basics. E3 and Business Premium include manual sensitivity labels, DLP for Exchange, SharePoint and OneDrive, retention policies, Audit Standard and Compliance Manager, and E3 also includes eDiscovery Standard. Auto-labeling, Endpoint DLP, Teams DLP, Insider Risk Management and the Premium versions of Audit and eDiscovery need E5, Microsoft Purview Suite or an add-on."
  - q: "How long does a DLP policy take to work?"
    a: "Microsoft says policies take effect about an hour after you turn them on. Run new policies in simulation mode first, where actions aren't applied, and tune the rules before you enforce."
---

What is Microsoft Purview? It's not one product. It's Microsoft's family of solutions to find, protect and govern data wherever it lives, grouped into data security, data governance and data compliance and managed in one portal. Microsoft Learn describes it as "a comprehensive set of solutions that helps your organization govern, protect, and manage data in the era of AI."

## What Is Microsoft Purview made of?

Microsoft groups Purview into three solution areas plus shared capabilities:

- **Data security:** Information Protection, Data Loss Prevention (DLP), Insider Risk Management, Information Barriers, Privileged Access Management, Data Security Investigations and Data Security Posture Management (DSPM).
- **Data governance:** Data Map and Unified Catalog.
- **Data compliance:** Audit, eDiscovery, Data Lifecycle Management, Records Management, Compliance Manager and Communication Compliance.
- **Shared capabilities:** sensitivity labels, classifiers, connectors, and data explorer and activity explorer.

The shared layer matters most. A sensitive information type defined once is reused by auto-labeling, DLP and Insider Risk Management. If your classification is weak, every solution on top of it is weak too.

Everything runs in the Microsoft Purview portal at purview.microsoft.com, which replaced the retired compliance portal and the classic governance portal. What you see depends on your permissions and your licenses.

## Which Microsoft Purview solutions need which license?

The basics come with Microsoft 365 E3 and Business Premium. Auto-labeling, Endpoint DLP, Insider Risk Management and the Premium tiers need E5, Microsoft Purview Suite or an add-on.

| Solution | Problem it solves | Licensing (per Microsoft's service description) |
|---|---|---|
| Information Protection (sensitivity labels) | Classify and encrypt files and mail, with markings | Manual labels: Microsoft 365 E3/E5, Business Premium. Auto-labeling: E5, Office 365 E5, Microsoft Purview Suite or E5 Information Protection and Governance |
| DLP for Exchange, SharePoint, OneDrive | Stop sensitive data from being shared to the wrong place | Microsoft 365 E3/E5, Business Premium, Office 365 E3/E5 |
| DLP for Teams and Endpoint DLP | Same control for chats and Windows or macOS devices | Microsoft 365 E5, Purview Suite or E5 Information Protection and Governance |
| Insider Risk Management | Detect risky user activity, such as data theft by departing users | Microsoft 365 E5, Purview Suite or E5 Insider Risk Management |
| DSPM | One view of sensitive data risk, including AI apps | A supporting Purview license per the service description, plus Microsoft 365 Copilot licenses for Copilot insights. See [DSPM considerations](https://learn.microsoft.com/purview/data-security-posture-management-considerations) |
| Audit | Who did what, and when | Standard: E3 and Business plans. Premium: E5, Purview Suite or E5 eDiscovery and Audit |
| eDiscovery | Find, hold and export content for legal cases | Standard: E3. Premium: E5, Office 365 E5, Purview Suite or E5 eDiscovery and Audit |
| Data Lifecycle and Records Management | Keep what you must, delete what you may | Retention policies: E3/E5, Business Premium. Disposition review, records, event-based retention: E5 or Purview Suite |
| Compliance Manager | Track controls for regulations and prove progress | Office 365 and Microsoft 365 licenses, including Business Premium. Available assessments depend on license |
| Communication Compliance | Detect policy violations in messages | Microsoft 365 E5, Office 365 E5, Purview Suite or E5 Insider Risk Management. Copilot prompt and response analysis needs E5 or Purview Suite plus Copilot |
| Data Map and Unified Catalog | Inventory and curate data assets | Enterprise version billed pay-as-you-go, hosted by a linked Azure resource. Being retired, see below |

Business Premium tenants can also buy add-ons such as Microsoft Purview Suite for Business Premium. The service description says these Business Premium add-ons are capped at 300 seats total.

## What is retiring in Purview data governance?

Microsoft is retiring Unified Catalog and classic Purview data governance (formerly Azure Purview) and consolidating data governance in Microsoft Fabric. New Purview data governance accounts can no longer be created. Existing capabilities stay in maintenance mode through November 12, 2027.

Microsoft states clearly that Purview as a whole is not being retired, and data security and compliance are not affected.

If you run Data Map scans today, plan the Fabric migration before November 12, 2027. For the background on what Data Map does, see [Microsoft Purview Data Map Explained Simply](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-data-map-explained-simply/).

## DSPM and DSPM for AI: which one?

The naming moved again. The current Data Security Posture Management, now in preview, answers four questions: what data do we have, where is it stored, who can access it, and how is it protected. It pulls insights from DLP, Insider Risk Management, sensitivity labels and Data Security Investigations, and adds AI observability. The earlier products are now called DSPM (classic) and DSPM for AI (classic). Microsoft says most new features go only into the current version.

You find it under **Solutions** > **DSPM** in the Purview portal. You need a role such as Compliance Administrator. Allow about a day after the first setup before data shows up.

My rule of thumb: if you roll out Microsoft 365 Copilot, open DSPM before the pilot, not after. Oversharing that nobody noticed becomes visible the moment Copilot can summarize it.

## Where should you start with Microsoft Purview?

Start with visibility, then labels and DLP in simulation mode, and add E5 features only once the basics are stable. This order works in most tenants I see:

1. **Turn on visibility.** Confirm audit is running, then look at data explorer and activity explorer. Don't change anything yet.
2. **Agree on a small label taxonomy.** Four or five sensitivity labels, written with the business. Publish them to a pilot group first.
3. **Run DLP in simulation mode.** Actions aren't applied in simulation. Tune the rules, then use policy tips to warn users before you block. Microsoft says policies take effect about an hour after you turn them on.
4. **Add retention.** Decide what you must keep and what you may delete, then build retention policies and labels.
5. **Prepare eDiscovery and Audit.** Know who runs a legal hold before you need one. Our guide [What Is eDiscovery in Microsoft Purview?](https://www.m365.fm/community/u/mirko-p/blog/what-is-ediscovery-in-microsoft-purview-cases-holds-export/) covers cases, holds and export.
6. **Use Compliance Manager as the tracker.** It starts from a score based on the Microsoft 365 data protection baseline and offers over 360 regulatory templates.
7. **Then E5 features.** Auto-labeling, Endpoint DLP and Insider Risk Management, once the basics are stable.

For Insider Risk Management: users are pseudonymized by default, and the departing-user template needs an HR connector. Involve HR and your works council before the first policy.

## Common Microsoft Purview pitfalls

- **Licensing per user.** Per the service description, any user benefiting from the service needs a license, including owners and members of shared sites.
- **Too many labels.** Faced with twelve options, users pick the first one.
- **Treating Purview as an IT project.** Labels, retention and legal holds are business decisions.

## Related

- [Microsoft Purview](https://www.m365.fm/entity/purview/)
- [Data loss prevention (DLP)](https://www.m365.fm/entity/dlp/)
- [Sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/)

## Sources

- [Learn about Microsoft Purview (Microsoft Learn)](https://learn.microsoft.com/purview/purview)
- [Learn about the Microsoft Purview portal (Microsoft Learn)](https://learn.microsoft.com/purview/purview-portal)
- [Microsoft Purview service description (Microsoft Learn)](https://learn.microsoft.com/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)
- [Learn about Unified Catalog (Microsoft Learn)](https://learn.microsoft.com/purview/unified-catalog)
- [Upgrade to the enterprise version of Microsoft Purview data governance (Microsoft Learn)](https://learn.microsoft.com/purview/data-governance-free-version-upgrade-to-enterprise)
- [Learn about Data Security Posture Management (Microsoft Learn)](https://learn.microsoft.com/purview/data-security-posture-management-learn-about)
- [Considerations for deploying Data Security Posture Management (Microsoft Learn)](https://learn.microsoft.com/purview/data-security-posture-management-considerations)
- [Learn about data loss prevention (Microsoft Learn)](https://learn.microsoft.com/purview/dlp-learn-about-dlp)
- [Learn about Insider Risk Management (Microsoft Learn)](https://learn.microsoft.com/purview/insider-risk-management)
- [Microsoft Purview Compliance Manager (Microsoft Learn)](https://learn.microsoft.com/purview/compliance-manager)
- [Microsoft Purview Information Protection (Microsoft Learn)](https://learn.microsoft.com/purview/information-protection)
