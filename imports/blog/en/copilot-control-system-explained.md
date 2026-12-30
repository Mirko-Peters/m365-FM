---
title: "Copilot Control System: What It Is and Which Controls You Need"
summary: "The Copilot Control System, now called Copilot controls, is Microsoft's framework to secure, manage and measure Copilot. See portals, licenses and roles."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [copilot-control-system, copilot-governance, purview, sharepoint-advanced-management, microsoft-365-admin-center]
video: xAGjqpubIlU
video_title: "Microsoft Copilot Strategy: It's Not Magic, It's Governance"
video_date: 2026-12-30
keypoints:
  - "Microsoft's current documentation calls the Copilot Control System \"Copilot controls\". It is a framework across several admin tools, not a product you buy."
  - "Copilot controls have three pillars: security and governance, management controls, and measurement and reporting."
  - "Microsoft calls controls at the A3/E3/G3 level foundational. Purview and Defender for Cloud Apps controls that need A5/E5/G5 are optimized."
  - "With an eligible base license, one assigned Microsoft Copilot license gives SharePoint administrators the SharePoint Advanced Management features that support a Copilot deployment."
  - "Blocking Copilot from processing files and emails with chosen sensitivity labels through Purview DLP requires an E5 license."
  - "The Data Protection Addendum and the EU Data Boundary don't apply to the web search queries Copilot generates."
faq:
  - q: "Is the Copilot Control System a separate license?"
    a: "No. Microsoft describes it as a framework, and each control follows the license of the product behind it. Many Purview controls work at the A3/E3/G3 level, others need A5/E5/G5. SharePoint Advanced Management features for Copilot come with the first assigned Copilot license."
  - q: "Does the Copilot Control System cover agents too?"
    a: "Yes. Microsoft lists Microsoft Copilot, Copilot Chat, prebuilt Microsoft 365 agents, and agents built in Copilot Studio and published to Microsoft 365 channels. Controls for agent sharing and Copilot Studio message capacity sit in the Power Platform admin center."
  - q: "Do I have to switch on audit logging for Copilot?"
    a: "Usually not. If auditing is enabled in your organization, Copilot interactions are logged automatically as part of Audit (Standard). Auditing is on by default for Microsoft 365 organizations, except those with small and medium business licenses such as Business Premium and unmanaged enterprise trials. Check the status and run a test search."
  - q: "Does Microsoft train its models on our Copilot prompts?"
    a: "No. Microsoft states that prompts, responses and data accessed through Microsoft Graph aren't used to train foundation models. The interactions are stored, however, so decide how long to keep them with a Purview retention policy."
  - q: "How many Copilot licenses do I need for the Copilot Dashboard?"
    a: "One Copilot license is enough to start data processing, which can take up to seven days. With 1 to 49 licenses you get readiness, adoption and impact pages. Agent insights, benchmarks and week or month trendlines need at least 50 Copilot or 50 Viva Insights licenses."
---

The Copilot Control System is Microsoft's framework for securing, managing and measuring Copilot and agents. Microsoft's current pages call it "Copilot controls". It isn't a single console or a separate license. The controls sit in the Microsoft 365 admin center, SharePoint admin center, Microsoft Purview, Power Platform admin center and Viva Insights.

## What is the Copilot Control System?

The Copilot Control System groups existing admin tools into three pillars. It covers Microsoft Copilot, Copilot Chat, prebuilt agents, and Copilot Studio agents published to Microsoft 365 channels.

| Pillar | What it covers | Main tools |
|---|---|---|
| Security and governance | Data security, AI security, compliance and privacy | Microsoft Purview, SharePoint Advanced Management |
| Management controls | Licensing and metering, agent lifecycle, customization | Microsoft 365 admin center, Power Platform admin center, Copilot Studio |
| Measurement and reporting | Readiness and adoption, productivity impact, business value | Copilot Dashboard, admin center usage reports |

Microsoft Learn and the Microsoft Adoption site now use the title "Copilot controls". The old name survives in some web addresses.

## Where do you find the Copilot Control System settings?

There is no single settings page. Start with the task, then open its portal.

| Task | Where | License level | Role |
|---|---|---|---|
| Change Copilot settings | Microsoft 365 admin center > **Copilot** > **Settings** | Depends on the setting | AI Administrator |
| Turn web search on or off | Cloud Policy, **Allow web search in Copilot** | Not stated on the policy page | Office Apps Administrator |
| Find overshared sites | SharePoint admin center > **Reports** > **Data access governance** | One Copilot license; E5 alone gives limited reports | SharePoint administrator |
| Audit interactions, set retention | Microsoft Purview | A3/E3/G3 | Purview permissions for the task |
| Block labeled files in Copilot | Purview DLP | E5 | For example, Purview Data Security AI Admin |
| Limit agent sharing | Power Platform admin center | Sharing rules need a managed environment | Admin; docs name no specific role |
| Track adoption | Copilot Dashboard in Viva Insights | From one Copilot license | Access assigned or granted automatically |

Global Reader can view the Copilot settings but can't change them. For a tour of the settings page, see [where to find the Copilot admin center](https://www.m365.fm/community/u/mirko-p/blog/copilot-admin-center-where-to-find-it-and-what-it-manages/).

## Which license do you need for the Copilot Control System?

You can start with E3 and one Copilot license. E5 adds automatic labeling and Copilot-specific blocking. Microsoft calls the two levels *foundational* and *optimized*.

| You need to... | Foundational (A3/E3/G3) | Optimized (A5/E5/G5) |
|---|---|---|
| Label files | Users apply labels manually | Labels apply automatically |
| Find oversharing | Data access governance reports | Targeted data risk assessments and policy suggestions |
| Keep content out of Copilot | Restrict discovery or access per site | Block by sensitivity label with DLP |
| Investigate use | Audit logs; prompts and responses through eDiscovery | Prompts, responses and web queries in activity explorer |
| Handle misuse | Built-in prompt injection protection | Insider Risk Management, Communication Compliance |

[SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) is the exception to the E3/E5 split. With an eligible base license, such as E3 or E5, and one assigned Copilot license, SharePoint administrators get the features that support Copilot. Restricted site creation by apps isn't included.

My recommendation: run the SharePoint reports before you buy E5 for Copilot. Needing label-based blocking or automatic labeling is a concrete reason to upgrade.

## Does the Copilot Control System limit what Copilot can see?

Only if you fix permissions or restrict content. A license turns Copilot on, and an admin role lets someone change settings. What Copilot shows depends on the user's own access: it surfaces only organizational data that the user has at least view permission for.

Group-based licensing and scoped roles help with administration, but they don't close an overshared site.

If a sensitivity label applies encryption, the user needs both the VIEW and EXTRACT usage rights before Copilot returns the data.

## What do Microsoft's Copilot contracts already cover?

The contracts cover how Microsoft handles your data, not your permissions. Microsoft Copilot and Copilot Chat fall under the Product Terms and the Data Protection Addendum (DPA), with Microsoft as data processor.

Three points matter for a rollout:

- **Location:** For EU customers, Copilot is an EU Data Boundary service. Outside the EU, queries may be processed in the US, the EU or other regions.
- **Web search:** The DPA and the EU Data Boundary don't apply to generated web search queries. Microsoft acts as data controller for them.
- **Output:** Microsoft doesn't claim ownership of the output, but it doesn't determine whether the output is protected by copyright.

So decide on web search with your privacy team. The policy can turn it off everywhere or only in Work mode. The Work mode option also disables it in Researcher and Cowork; Web mode and Copilot Chat keep it.

## Where should you start with the Copilot Control System?

Settle decisions and roles first, then fix access:

1. **Record the contract decisions.** Agree on web search, third-party models and retention with legal.
2. **Assign roles.** Name one AI Administrator, one SharePoint administrator and one Purview owner.
3. **Run the oversharing reports.** Use the permission reports first, then ask site owners for a site access review.
4. **Restrict the worst sites temporarily.** Restricted Content Discovery hides a site from Copilot's tenant-wide discovery. It doesn't change permissions and doesn't support OneDrive.
5. **Test audit and set retention.** Search for a known Copilot interaction, then create the retention policy.
6. **Add DLP if you have E5.** Policy updates can take up to four hours to take effect.
7. **Measure.** Review adoption and open access problems together.

Don't expand the pilot while a site with sensitive content is still open to everyone. For details, see the [Copilot governance guardrails](https://www.m365.fm/community/u/mirko-p/blog/copilot-governance-guardrails-permissions-policies/) and the [90-day adoption plan](https://www.m365.fm/community/u/mirko-p/blog/copilot-adoption-plan-90-day-rollout/).

## What can't Copilot controls do?

Four limits matter. The video for this article gets the first and third wrong:

- **Defender doesn't cut off Copilot answers.** The video credits Defender for Endpoint, but Purview DLP stops Copilot from processing labeled content. Endpoint DLP, also in Purview, covers device actions such as pasting into restricted websites.
- **DLP doesn't make a file invisible.** A blocked item can still appear in the citations. DLP also can't scan files uploaded into a prompt.
- **Labels don't always carry over.** The video says inheritance needs no human intervention. Microsoft documents inheritance for new content in Word, PowerPoint and Outlook. Users can override an inherited label, and can remove it if labeling isn't mandatory.
- **The default data risk assessment doesn't check every site.** It covers the 100 most-used SharePoint sites each week. Other sites need a custom assessment in Purview Data Security Posture Management (DSPM), the successor to DSPM for AI (classic).

## Sources

- [Copilot controls overview](https://learn.microsoft.com/en-us/copilot/implement/copilot-controls-overview)
- [Copilot controls security and governance](https://learn.microsoft.com/en-us/copilot/implement/copilot-controls-security-governance)
- [Copilot controls for management](https://learn.microsoft.com/en-us/copilot/implement/copilot-controls-management)
- [Copilot controls measurement and reporting](https://learn.microsoft.com/en-us/copilot/implement/copilot-controls-measurement-reporting)
- [Copilot controls, Microsoft Adoption](https://adoption.microsoft.com/copilot/control-system/)
- [Configure Copilot settings in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/configure-copilot-admin-center)
- [Data, privacy and security for Microsoft Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy)
- [Enterprise data protection](https://learn.microsoft.com/en-us/copilot/microsoft-365/enterprise-data-protection)
- [Manage web search in Copilot](https://learn.microsoft.com/en-us/microsoft-365/copilot/manage-public-web-access)
- [SharePoint Advanced Management licensing](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing)
- [SharePoint Advanced Management prerequisites](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-prerequisites)
- [Data access governance reports](https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports)
- [Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery)
- [Purview DLP for Copilot](https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about)
- [Endpoint DLP](https://learn.microsoft.com/en-us/purview/endpoint-dlp-learn-about)
- [Purview protections for Microsoft Copilot](https://learn.microsoft.com/en-us/purview/ai-m365-copilot)
- [Audit logs for Copilot and AI applications](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Turn auditing on or off](https://learn.microsoft.com/en-us/purview/audit-log-enable-disable)
- [DSPM for AI (classic)](https://learn.microsoft.com/en-us/purview/dspm-for-ai)
- [Data risk assessments](https://learn.microsoft.com/en-us/purview/data-security-posture-management-oversharing)
- [Copilot Dashboard](https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard)
