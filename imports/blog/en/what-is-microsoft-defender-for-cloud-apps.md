---
title: "What Is Microsoft Defender for Cloud Apps? CASB Explained"
summary: "Microsoft Defender for Cloud Apps is Microsoft's CASB for SaaS apps: it finds shadow IT, scores app risk, detects threats and controls sessions and data."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [microsoft-defender-for-cloud-apps, shadow-it, conditional-access, microsoft-defender-for-endpoint, microsoft-365-e5]
video: f3U-st1RofE
video_title: "Microsoft Defender for Cloud Apps   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Defender for Cloud Apps is a SaaS security service that combines cloud access security broker (CASB) features, SaaS security posture management and app-to-app (OAuth) protection."
  - "The cloud app catalog lists more than 31,000 discoverable cloud apps, each scored on more than 90 risk factors in the categories general, security, compliance and legal."
  - "Cloud Discovery reads firewall and proxy logs or uses the native Microsoft Defender for Endpoint integration, which needs no extra traffic routing."
  - "Apps tagged Unsanctioned are blocked on Defender for Endpoint devices through network protection, with up to three hours of latency."
  - "Anomaly detection policies are on by default and have an initial learning period of seven days."
  - "Defender for Cloud Apps is included in Microsoft 365 E5 and EMS E5, not in Microsoft 365 Business Premium. Microsoft Entra ID P1 includes only Cloud App Discovery, a discovery subset."
faq:
  - q: "Is Defender for Cloud Apps the same as Microsoft Cloud App Security?"
    a: "Yes. Microsoft Cloud App Security (MCAS) is the former name of Microsoft Defender for Cloud Apps. You still see the old name in places such as the *.mcas.ms suffix that the reverse proxy adds to app URLs during monitored sessions."
  - q: "Do I need to install an agent for Defender for Cloud Apps?"
    a: "No dedicated agent is required. Session control works through Microsoft Entra Conditional Access and a reverse proxy, or in-browser protection in Microsoft Edge for Business. Endpoint discovery reuses the logs of the Defender for Endpoint sensor that onboarded devices already run."
  - q: "Can Defender for Cloud Apps protect non-Microsoft apps like Salesforce or Google Workspace?"
    a: "Yes. API app connectors exist for apps such as Salesforce, Google Workspace, Box, Dropbox, Slack, ServiceNow and AWS. What each connector can do differs by provider, for example user governance, file scanning or token removal."
  - q: "What is the difference between Defender for Cloud Apps and Office 365 Cloud App Security?"
    a: "Office 365 Cloud App Security is a reduced edition that supports only the Office 365 app connector, discovers more than 750 apps and offers only manual log upload. The full Defender for Cloud Apps covers the whole catalog, cross-SaaS DLP and session control for any cloud or on-premises app."
  - q: "Where do I find Defender for Cloud Apps in the admin portal?"
    a: "It lives in the Microsoft Defender portal under Cloud Apps, for example the Cloud discovery dashboard for shadow IT. App connectors and other settings are under Settings > Cloud Apps, for example Settings > Cloud Apps > Connected apps > App Connectors."
---

Microsoft Defender for Cloud Apps is Microsoft's cloud access security broker (CASB) for SaaS applications. It discovers which cloud apps your users actually use, scores each app's risk, detects suspicious activity inside connected apps and controls sessions and sensitive files. It runs in the Microsoft Defender portal, shares signals with Microsoft Defender XDR and was previously called Microsoft Cloud App Security (MCAS).

## What does Microsoft Defender for Cloud Apps do?

Microsoft Learn groups the service into four areas:

- **CASB functionality:** shadow IT discovery, visibility into cloud app usage, protection against app-based threats and information protection.
- **SaaS security posture management (SSPM):** it surfaces misconfigurations in connected apps as security recommendations, which you see in Microsoft Security Exposure Management and Microsoft Secure Score.
- **Advanced threat protection:** user and entity behavior analytics (UEBA), malware detection and adaptive access control, correlated in Microsoft Defender XDR incidents.
- **App-to-app protection:** app governance for OAuth apps that hold permissions to data in other apps.

A **CASB** is a control point between users and cloud services. **Shadow IT** is software that employees use for work without IT knowing, such as a free file transfer site or an AI writing tool.

## How does Cloud Discovery find shadow IT?

Cloud Discovery matches network traffic logs against the cloud app catalog and shows a dashboard of apps, users, IP addresses and traffic volume. It gets data in three ways:

1. **Manual log upload** of firewall or proxy logs, which gives you a snapshot of a period.
2. **Automated upload** through a log collector or API, for continuous reports.
3. **Native Microsoft Defender for Endpoint integration.** Microsoft Learn states it "doesn't require extra deployment steps or routing or mirroring traffic from your endpoints". You also see which user did what from which device.

The endpoint integration needs a Defender for Cloud Apps license plus Defender for Endpoint Plan 2 or Microsoft Defender for Business, and onboarded Windows 10, Windows 11 or macOS devices.

## How does the cloud app catalog score app risk?

The cloud app catalog lists more than 31,000 discoverable cloud apps. Each app is scored on more than 90 risk factors, grouped into four categories:

| Category | What it checks |
|---|---|
| General | Company facts such as domain, founding year and popularity |
| Security | Data security standards such as multifactor authentication, encryption, data classification and data ownership |
| Compliance | Compliance standards the vendor upholds, such as HIPAA, CSA and PCI-DSS |
| Legal | Data protection and privacy regulations and policies, such as DMCA and data retention policy |

Each property gets a score between 0 and 10, which is weighted into a category subscore; the total score is a weighted average of those subscores. You act on the result with tags. **Sanctioned** marks an approved app. **Unsanctioned** apps are pushed to Defender for Endpoint and blocked by Microsoft Defender Antivirus network protection in block mode, with a latency of up to three hours. **Monitored** apps show users a bypassable warning with a link to your approved apps.

My rule of thumb: tag nothing as Unsanctioned in the first two weeks. Find out who uses an app and why, or you push people to the next unknown tool.

## Which threats does Defender for Cloud Apps detect?

Built-in anomaly detection policies are on by default. They have an initial learning period of seven days, during which not all alerts are raised. Examples:

- **Impossible travel:** activity from two locations that are too far apart for the time between them.
- **Activity from infrequent country/region:** activity from a location that is new or rare for your organization.
- **Unusual file download, share or deletion** by a single user.

Since June 2025, Microsoft has been moving these policies to a dynamic threat detection model. Several legacy policies, such as Suspicious inbox forwarding, Activity from anonymous IP addresses, Activity from suspicious IP addresses and Ransomware activity, were disabled. Microsoft says protection continues and no admin action is required. You can add your own activity, file and session policies with governance actions in connected apps.

## How does it protect data and sessions?

Defender for Cloud Apps protects data in two ways: API app connectors for data at rest and Conditional Access app control for live sessions.

**App connectors** read users, activities and files through each provider's API. Supported apps include Microsoft 365, Google Workspace, Salesforce, Box, Dropbox, Slack, ServiceNow, GitHub and AWS. Depending on the app, you can scan files, apply sensitivity labels, quarantine files or remove external collaborators.

**Conditional Access app control** routes a session through Defender for Cloud Apps via a Microsoft Entra Conditional Access policy. It can block download, cut, copy and print of sensitive documents on unmanaged devices, or require labeling and encryption on download through Microsoft Purview Information Protection. It needs no device agent and applies only to browser-based access. Microsoft Edge for Business users get in-browser protection (preview), and other browsers go through a reverse proxy with an `*.mcas.ms` suffix. For the step-by-step setup, see [block file downloads on unmanaged devices with Conditional Access session controls](https://www.m365.fm/community/u/mirko-p/blog/block-downloads-unmanaged-devices-conditional-access-session-controls/).

## Which license do you need for Defender for Cloud Apps?

The full product is in Microsoft 365 E5, A5 and G5, Enterprise Mobility + Security E5, the Microsoft Defender Suite, the Microsoft Purview Suite, and as a standalone license. Microsoft 365 Business Premium is not on that list: its Defender for Business can feed the endpoint integration but does not license Defender for Cloud Apps. Conditional Access app control also requires Microsoft Entra ID P1 for the users.

| Offering | Included in | Scope |
|---|---|---|
| Defender for Cloud Apps | Microsoft 365 E5, EMS E5, standalone and suites listed above | Full CASB, app governance, session control for any cloud and on-premises app |
| Office 365 Cloud App Security | See the Office 365 licensing datasheet | Office 365 connector only, 750+ apps, manual log upload |
| Cloud App Discovery | Microsoft Entra ID P1, EMS E3, Microsoft 365 E3 | Discovery subset: 31,000+ apps, manual and automatic log upload |

If you only have Entra ID P1, start with Cloud App Discovery to size your shadow IT problem. Buy the full product when you need app connectors, session control or endpoint-based blocking.

## How do you get started?

Start with visibility, then add controls in stages.

1. **See:** turn on Cloud Discovery with log upload or the Defender for Endpoint integration. Block nothing yet.
2. **Decide:** review risk scores and tag apps Sanctioned, Monitored or Unsanctioned.
3. **Connect:** add app connectors for your main SaaS apps and review the alerts after the learning period.
4. **Enforce:** add Conditional Access app control for unmanaged devices, then tune policies against false positives.

For how Defender for Cloud Apps fits next to the other Microsoft security tools, see [Intune vs Entra ID vs Defender vs Purview](https://www.m365.fm/community/u/mirko-p/blog/intune-vs-entra-id-vs-defender-vs-purview/) and the entity page for [Microsoft Defender for Cloud Apps](https://www.m365.fm/entity/microsoft-defender-for-cloud-apps/).

## Sources

- https://learn.microsoft.com/en-us/defender-cloud-apps/what-is-defender-for-cloud-apps
- https://learn.microsoft.com/en-us/defender-cloud-apps/risk-score
- https://learn.microsoft.com/en-us/defender-cloud-apps/editions-cloud-app-security-o365
- https://learn.microsoft.com/en-us/defender-cloud-apps/editions-cloud-app-security-aad
- https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description
- https://learn.microsoft.com/en-us/defender-cloud-apps/mde-integration
- https://learn.microsoft.com/en-us/defender-cloud-apps/mde-govern
- https://learn.microsoft.com/en-us/defender-cloud-apps/anomaly-detection-policy
- https://learn.microsoft.com/en-us/defender-cloud-apps/proxy-intro-aad
- https://learn.microsoft.com/en-us/defender-cloud-apps/enable-instant-visibility-protection-and-governance-actions-for-your-apps
- https://learn.microsoft.com/en-us/defender-cloud-apps/security-saas
- https://techcommunity.microsoft.com/blog/microsoft-security-blog/announcing-microsoft-defender-for-cloud-apps/2835842
