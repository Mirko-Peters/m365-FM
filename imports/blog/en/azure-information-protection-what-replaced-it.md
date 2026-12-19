---
title: "Azure Information Protection: What Replaced It and What Is Left"
summary: "Azure Information Protection is now part of Microsoft Purview Information Protection. What was retired, what replaced it and what your licenses still cover."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [microsoft-information-protection, purview, sensitivity-labels, auto-labeling, dlp]
video: C2AJ2lDTd44
video_title: "Microsoft Purview and Azure Information Protection - How to Use the Data Protection Features You Already Have"
video_date: 2026-12-09
keypoints:
  - "Azure Information Protection (AIP) is now part of Microsoft Purview Information Protection and supplies its encryption service, Azure Rights Management."
  - "The AIP classic client and label management in the Azure portal were deprecated as of March 31, 2021. Labels are now managed in the Microsoft Purview portal."
  - "Microsoft retired the AIP unified labeling add-in for Office in April 2024. Word, Excel, PowerPoint and Outlook now use built-in sensitivity labels."
  - "The AIP unified labeling client was replaced by the Microsoft Purview Information Protection client: scanner, PowerShell, File Labeler and Viewer, without an Office add-in."
  - "Manual sensitivity labeling is included in Microsoft 365 E3, E5 and Business Premium. Automatic service-side labeling needs E5 or an E5 Information Protection and Governance add-on."
  - "The AIP Premium P1 standalone offer has not been available to new customers since January 2024."
faq:
  - q: "Is Azure Information Protection still supported?"
    a: "The name survives, but the old pieces don't. The classic client, Azure portal label management and the Office add-in are retired. The Azure Rights Management encryption service, sensitivity labels and the Microsoft Purview Information Protection client are supported and are documented under Microsoft Purview."
  - q: "Do I still need the AIP add-in to label documents in Office?"
    a: "No. The add-in is retired and no longer supported. Microsoft Learn says the Office policy setting Use the Azure Information Protection add-in for sensitivity labeling must be Not configured or Disabled, because Enabled stops built-in labeling from working."
  - q: "Can I still buy Azure Information Protection Premium P1?"
    a: "Not as a new customer. The AIP P1 standalone offer has not been available to new customers since January 2024. Microsoft points existing users to the Purview Information Protection capabilities in Microsoft 365 plans instead."
  - q: "How often do I need to update the Purview Information Protection client?"
    a: "At least once a year. Microsoft supports each generally available version of the client for one year after release, and older 3.x versions are listed as retired. Plan a yearly update for the scanner servers and any PCs that use the File Labeler."
  - q: "Can external recipients open email protected with a sensitivity label?"
    a: "Yes. According to the Microsoft Purview service description, recipients don't need a subscription to view encrypted messages or send encrypted replies."
---

Microsoft Purview Information Protection replaced Azure Information Protection (AIP). AIP is no longer a separate product you install. The AIP classic client and Azure portal label management were deprecated in 2021, and the AIP Office add-in was retired in April 2024. What remains is the Azure Rights Management encryption service, sensitivity labels and the Purview Information Protection client.

This article covers what is gone, what replaced each part and what your current licenses already include. Dates and license rules come from Microsoft Learn.

## What happened to Azure Information Protection?

Azure Information Protection was retired in stages, and its working parts moved into Microsoft Purview. Microsoft Learn now describes AIP as the provider of "the encryption service, Azure Rights Management, that's used by Microsoft Purview Information Protection".

| AIP component | Status | What replaced it |
|---|---|---|
| AIP classic client | Deprecated as of March 31, 2021 | Unified labeling, now Purview Information Protection |
| Label management in the Azure portal | Deprecated as of March 31, 2021 | Sensitivity labels in the Microsoft Purview portal |
| AIP unified labeling add-in for Office | Retired in April 2024 | Sensitivity labels built into Office apps |
| AIP unified labeling client | Replaced | Microsoft Purview Information Protection client |
| AIP Premium P1 standalone | No new customers since January 2024 | Purview Information Protection in Microsoft 365 plans |
| Azure Rights Management service | Active | Still the encryption service behind labels |

The Microsoft Lifecycle page for the classic client lists a start date of October 1, 2016 and states that the classic client and label management in the Azure portal "are being deprecated as of March 31, 2021". The Azure Information Protection service description says Microsoft "retired the AIP Unified Labeling add-in for Office in April 2024".

## What is Microsoft Purview Information Protection?

Microsoft Purview Information Protection is the current name for Microsoft's classification, labeling and protection stack. It has four parts that matter for former AIP customers:

- **Sensitivity labels** classify files and emails and can add markings or encryption. You create them in the Microsoft Purview portal under Solutions > Information Protection > Sensitivity labels and publish them under Solutions > Information Protection > Publishing policies.
- **Azure Rights Management** is, per Microsoft Learn, "the main cloud-based encryption service from Microsoft Purview Information Protection". It encrypts files and email when a label applies protection. For new subscriptions, activation is automatic.
- **The Microsoft Purview Information Protection client** for Windows. Its release notes say it "includes the Information Protection Scanner, PowerShell, File Labeler (previously Azure Information Protection Classify & Protect) and Viewer". It has no Office add-in.
- **The Microsoft Information Protection SDK**, for developers who want to read or apply labels in their own apps.

For creating, publishing and fixing labels step by step, see [Sensitivity Labels in Microsoft 365: Create, Apply and Troubleshoot](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-in-microsoft-365-create-apply-troubleshoot/). This article stays with the AIP migration and licensing question.

## Does the old AIP add-in still work in Office?

No. Microsoft Learn states that the Windows Office add-in from the AIP unified labeling client "is now retired and no longer supported". Client version 3.0.58.0 (May 2024) removed the add-in from the installation package. An interactive upgrade from the unified labeling client asks you to acknowledge that removal.

The catch is a leftover policy. If the Office setting **Use the Azure Information Protection add-in for sensitivity labeling** is still set to Enabled, Microsoft Learn warns that "you won't be able to use sensitivity labeling in Office apps". It must be Not configured (the default) or Disabled.

My recommendation: search your Group Policy objects and Intune configuration profiles for that setting before you blame label policies. It's a common reason labels don't appear on machines that once ran AIP.

## What still needs the Purview Information Protection client?

Built-in labeling covers Office apps. The client covers everything outside them:

- **Files outside Office apps**, labeled from File Explorer with the File Labeler (right-click "Apply sensitivity label with Microsoft Purview").
- **On-premises file shares**, which the scanner discovers and can label.
- **Bulk jobs** with PowerShell, for example labeling or removing protection on many files at once.
- **Opening protected files** that Office can't open, with the Viewer.

Keep the client current. Microsoft supports each generally available version for one year after release, and earlier 3.x versions are listed as retired. Version 3.2.181.0, released November 11, 2026, is supported through November 11, 2027.

## Which Azure Information Protection features are already in your license?

Most of what AIP used to sell separately is now part of Microsoft 365 plans. The Microsoft Purview service description lists these user rights:

| Capability | Included in (examples from Microsoft's licensing guidance) |
|---|---|
| Manual sensitivity labeling | Microsoft 365 E3, E5, F1, F3, Business Premium; Office 365 E3, E5; EMS E3/E5; AIP Plan 1 and 2 |
| Purview Message Encryption | Microsoft 365 E3, E5, F3, Business Premium; Office 365 E3, E5 |
| Client- and service-side automatic labeling | Microsoft 365 E5, Office 365 E5, Microsoft 365 E5 Information Protection and Governance |
| Client-side automatic labeling only | Enterprise Mobility + Security E5 |
| Scanner discovery | Microsoft 365 E3 |
| Scanner labeling, including automatic labeling | Microsoft 365 E5 or Microsoft 365 E5 Information Protection and Governance |
| Double Key Encryption | Microsoft 365 E5, AIP Premium P2 (including EMS E5) |

So an E3 or Business Premium tenant can already publish labels that users apply by hand, encrypt with Azure Rights Management and send protected email. Automatic labeling is where E5 or an add-on starts.

## How do you migrate from AIP to Microsoft Purview?

My rule of thumb, in this order:

1. **Remove the add-in path.** Set the Office policy to Not configured or Disabled and uninstall old AIP clients.
2. **Install the current Purview Information Protection client** only where you need File Explorer labeling, the Viewer, PowerShell or the scanner. For silent upgrades from an AIP client, uninstall it first or set the AllowMajorVersionUpgrade registry value to 1. Scanner servers have their own upgrade article.
3. **Check labels in the Purview portal.** Labels and policies live there now, not in the Azure portal.
4. **Start with three labels.** General, Confidential and Highly Confidential cover most small and mid-size tenants. Add encryption only to the top label first, for HR, finance and contract files.
5. **Pair labels with DLP.** Run [Microsoft Purview DLP](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-purview-dlp/) policies in simulation first, then switch on policy tips, then block.

A common pitfall is an old AIP design with a dozen labels and user-defined permissions. Version 3.0.58.0 removed the User-Defined Permissions option for labels with protection in the client, so rebuild those scenarios with labels that set permissions centrally.

## Related

- [Microsoft Information Protection](https://www.m365.fm/entity/microsoft-information-protection/)
- [Sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/)
- [Microsoft Purview](https://www.m365.fm/entity/purview/)
- [What Is Microsoft Purview? Data Security, Governance, Compliance](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-purview-data-security-governance-compliance/)

## Sources

- [What is Azure Information Protection? (Microsoft Learn)](https://learn.microsoft.com/azure/information-protection/what-is-information-protection)
- [Azure Information Protection classic client lifecycle (Microsoft Learn)](https://learn.microsoft.com/en-us/lifecycle/products/azure-information-protection-classic-client)
- [Azure Information Protection service description (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/azure-information-protection)
- [About the Microsoft Purview Information Protection client (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/about-infoprotect-client)
- [Microsoft Purview Information Protection client: release management and supportability (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/information-protection-client-relnotes)
- [Manage sensitivity labels in Office apps (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/sensitivity-labels-office-apps)
- [What is Azure Rights Management? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/information-protection/what-is-azure-rms)
- [Microsoft Purview service description: licensing guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description)
- [Extend sensitivity labeling on Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/information-protection-client)
- [Create and configure sensitivity labels and their policies (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/create-sensitivity-labels)
