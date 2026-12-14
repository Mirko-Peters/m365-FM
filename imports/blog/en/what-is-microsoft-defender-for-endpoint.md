---
title: "Microsoft Defender for Endpoint: What It Is, Plans, EDR, Setup"
summary: "Microsoft Defender for Endpoint is Microsoft's enterprise endpoint security platform. What Plan 1 and Plan 2 include, how EDR works and how to start."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [microsoft-defender-for-endpoint, endpoint-detection-and-response, microsoft-defender-antivirus, attack-surface-reduction-rules, automatic-attack-disruption, microsoft-365-e5]
video: rtLNCkarD5M
video_title: "Microsoft Defender for Endpoint   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Defender for Endpoint is an enterprise endpoint security platform that helps prevent, detect, investigate and respond to advanced threats on endpoints."
  - "Defender for Endpoint supports Windows, macOS, Linux, Android and iOS devices."
  - "Plan 1 covers prevention: next-generation anti-malware, attack surface reduction rules, device control, endpoint firewall, network protection and application control."
  - "Plan 2 adds endpoint detection and response, automated investigation and remediation, vulnerability management, threat analytics and deep analysis."
  - "Microsoft 365 E3 includes Plan 1, Microsoft 365 E5 includes Plan 2, and Microsoft 365 Business Premium includes Microsoft Defender for Business."
  - "Defender for Endpoint data is retained for 180 days in the portal. Advanced hunting queries reach back 30 days."
  - "Defender for Endpoint Plan 1 and Plan 2 don't include server licenses. Servers need a separate server license such as Defender for Servers."
faq:
  - q: "Does Defender for Endpoint replace my third-party antivirus?"
    a: "It can, but it doesn't have to. If another anti-malware product stays active, Microsoft Defender Antivirus goes into passive mode while the Defender for Endpoint sensor keeps collecting data. The agent still depends on Defender Antivirus to scan files, so keep its security intelligence updates configured either way."
  - q: "Is Defender for Endpoint the same as Microsoft Defender Antivirus?"
    a: "No. Microsoft Defender Antivirus is built into Windows and is a major component of next-generation protection in Defender for Endpoint. Defender for Endpoint is the platform around it that adds central management, attack surface reduction and, with Plan 2, endpoint detection and response, automated investigation and vulnerability management."
  - q: "Can I protect Windows Server with a Microsoft 365 E5 license?"
    a: "No. Defender for Endpoint Plan 1 and Plan 2 don't include server licenses. To onboard servers you need Microsoft Defender for Servers Plan 1 or Plan 2, Microsoft Defender for Endpoint Server, or Defender for Business servers for small and medium-sized businesses."
  - q: "What is the difference between Defender for Endpoint and Defender for Business?"
    a: "Microsoft Defender for Business is a separate product for small and medium-sized businesses with up to 300 employees and is included in Microsoft 365 Business Premium. It is not a renamed Defender for Endpoint Plan 2. Microsoft 365 E3 includes Defender for Endpoint Plan 1, and Microsoft 365 E5 includes Plan 2."
  - q: "How long does the Intune connection take to show as enabled?"
    a: "After you turn on the Intune connection in the Defender portal, Microsoft Learn says the connection status in the Intune admin center can take up to 15 minutes to show Enabled. If it still shows Unavailable, confirm that Intune connection is turned on under Advanced features in the Defender portal and that you selected Save preferences."
---

Microsoft Defender for Endpoint is Microsoft's enterprise endpoint security platform that helps organizations prevent, detect, investigate and respond to advanced threats on laptops, desktops, servers and mobile devices. It combines next-generation antivirus, attack surface reduction, endpoint detection and response (EDR), automated investigation and vulnerability management in one cloud service managed from the Microsoft Defender portal. It comes in two plans: Plan 1 covers prevention, and Plan 2 adds EDR, automated investigation and vulnerability management. Microsoft 365 E3 includes Plan 1, and Microsoft 365 E5 includes Plan 2.

## What does Microsoft Defender for Endpoint do?

Defender for Endpoint protects devices before, during and after an attack. Prevention blocks known and suspicious activity, EDR detects what gets through, and automated response contains it.

Microsoft Learn lists these capability areas:

- **Next-generation protection** with ransomware prevention. Microsoft Defender Antivirus, which is built into Windows 10, Windows 11 and Windows Server, is a major component of it.
- **Attack surface reduction** to block common attack techniques, for example through [attack surface reduction rules](https://www.m365.fm/entity/attack-surface-reduction-rules/).
- **Endpoint detection and response**, which records device behavior and raises alerts on suspicious activity.
- **Autonomous protection**, including automatic attack disruption and predictive shielding.
- **Vulnerability management** to find and prioritize missing updates and weak configurations.
- **Endpoint Attack Notifications** and **APIs** for integration with existing workflows.

Defender for Endpoint supports Windows, macOS, Linux, Android and iOS. It is part of Microsoft Defender XDR, so its alerts are correlated with signals from identities, email and cloud apps into one incident.

## How is Defender for Endpoint different from traditional antivirus?

Traditional antivirus checks files against known signatures. Defender for Endpoint also records what happens on the device and keeps that history, so an analyst can see an attack that started with a file nobody had seen before.

| Question | Traditional antivirus | Microsoft Defender for Endpoint |
|---|---|---|
| What does it look at? | Files and signatures | Files, processes, network connections and device behavior |
| What happens after a breach? | Little or no visibility | EDR alerts, timeline and incident view |
| How long is history kept? | Little or none | 180 days of data visible in the portal |
| Who responds? | The user or an admin, manually | Automated investigation and remediation (Plan 2) plus analyst actions |
| Does it know your weak spots? | No | Vulnerability management (Plan 2) |

## What is the difference between Defender for Endpoint Plan 1 and Plan 2?

According to the Microsoft Defender service description, Plan 1 delivers next-generation anti-malware, attack surface reduction rules, device control, endpoint firewall, network protection and application control. Plan 2 includes everything in Plan 1 and adds endpoint detection and response, automated investigation and remediation, threat and vulnerability management, threat analytics, sandbox (deep analysis) and Microsoft Threat Experts. Its targeted attack notifications are now called Endpoint Attack Notifications, and intake of new customers is paused.

| License | What you get for endpoints |
|---|---|
| Microsoft 365 E3 / A3 / G3 | Defender for Endpoint Plan 1 |
| Microsoft 365 E5 / A5 / G5 | Defender for Endpoint Plan 2 |
| Windows 11 Enterprise E5 / A5 | Defender for Endpoint Plan 2 |
| Microsoft 365 Business Premium | Microsoft Defender for Business |
| Standalone | Plan 1 or Plan 2 as a separate license |

Two details often get missed: Defender for Business is a separate product for businesses with up to 300 employees, and Plan 1 and Plan 2 don't include server licenses. For the wider license picture, see [Microsoft 365 licensing explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-licensing-explained-business-enterprise-e3-e5-add-ons/).

My recommendation: if you already pay for Microsoft 365 E5, check whether your devices are actually onboarded. A licensed but unused Plan 2 is the most common gap I see.

## How does EDR work in Defender for Endpoint?

Endpoint detection and response (EDR) is the part that finds attacks after prevention has failed. The sensor on each device sends behavioral data to the cloud service, where it is analyzed for suspicious patterns.

Data is retained for 180 days and stays visible across the portal; advanced hunting can query it for 30 days. That gives a security team enough history to trace an attack back to the first phishing click instead of only seeing the final ransomware alert.

Related alerts are grouped into incidents. In Microsoft Defender XDR, an incident can combine an endpoint alert with alerts from Defender for Office 365 and Defender for Identity, so the analyst sees one attack story instead of separate alerts in separate portals.

### What is automatic attack disruption?

Automatic attack disruption is a Defender XDR capability that contains compromised assets while an attack is still running. Microsoft says it correlates signals to identify active ransomware campaigns and other sophisticated attacks with high confidence.

On devices onboarded to Defender for Endpoint, the documented actions include:

- **Contain device:** blocks communication from a suspicious device.
- **Contain IP:** blocks communication from an IP address of an undiscovered or non-onboarded device.
- **Contain user:** blocks communication from a suspicious identity to reduce lateral movement and remote encryption.

These policies are applied on all onboarded devices, so coverage matters. A device that isn't onboarded can't enforce containment. For containment actions, Microsoft says Defender maintains a confidence level (detector precision) of 99% or higher.

## How do you get started with Microsoft Defender for Endpoint?

My rule of thumb: get every device onboarded with default protection before you fine-tune anything.

1. **Check your license.** Confirm whether you have Plan 1, Plan 2 or Defender for Business, and whether servers need a separate license.
2. **Connect Intune and Defender.** In the Defender portal, go to **System** > **Settings** > **Endpoints** > **General** > **Advanced features**, turn on **Intune connection** and select **Save preferences**. In the Intune admin center, open **Endpoint security** > **Defender for Endpoint** and confirm the connection status shows **Enabled**. This can take up to 15 minutes.
3. **Onboard devices.** Supported Windows versions include Windows 10 and 11 Pro, Enterprise and Education, and Windows Server 2012 R2 and later. On Windows, the onboarding package switches on the sensor that is already part of the operating system. On macOS, Android and iOS you deploy the Microsoft Defender for Endpoint app, for example through Intune, and on Linux you install the Defender for Endpoint package.
4. **Apply protection policies.** Use Intune endpoint security policies for antivirus, attack surface reduction and EDR. Test attack surface reduction rules in audit mode first.
5. **Monitor incidents.** Somebody must own the alert queue. If you have no security staff, consider a managed detection and response service such as Microsoft Defender Experts MDR.

If onboarding stalls, see [Windows Server will not onboard to Defender for Endpoint](https://www.m365.fm/community/u/mirko-p/blog/windows-server-will-not-onboard-to-defender-for-endpoint/) and [Defender and Intune misconfigurations to check](https://www.m365.fm/community/u/mirko-p/blog/defender-and-intune-common-misconfigurations-to-check/). The [Microsoft Defender for Endpoint entity page](https://www.m365.fm/entity/microsoft-defender-for-endpoint/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint
- https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-defender-service-description
- https://learn.microsoft.com/en-us/defender-endpoint/minimum-requirements
- https://learn.microsoft.com/en-us/defender-endpoint/data-storage-privacy
- https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption
- https://learn.microsoft.com/en-us/intune/intune-service/protect/advanced-threat-protection-configure
- https://learn.microsoft.com/en-us/defender-xdr/defender-experts/defender-experts-mdr-overview
- https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-antivirus-windows
- https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/configure-integration
- https://learn.microsoft.com/en-us/defender-endpoint/linux-install-manually
- https://learn.microsoft.com/en-us/defender-endpoint/endpoint-attack-notifications
