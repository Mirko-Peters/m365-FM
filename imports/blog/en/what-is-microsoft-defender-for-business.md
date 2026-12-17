---
title: "What Is Microsoft Defender for Business? Features, Limits, Cost"
summary: "Microsoft Defender for Business is endpoint security for companies with up to 300 users. What it includes, how setup works, its limits and how to license it."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [microsoft-defender-for-business, microsoft-defender-for-endpoint, microsoft-365-business-premium, endpoint-detection-and-response, intune]
video: JHKpGqghhWU
video_title: "Microsoft Defender for Business: Enterprise Security for SMBs"
video_date: 2026-12-06
keypoints:
  - "Microsoft Defender for Business is an endpoint security product designed for small and medium-sized businesses with up to 300 users."
  - "Defender for Business includes the features of Defender for Endpoint Plan 1, some features of Plan 2 and a few features made for smaller businesses."
  - "One user license lets you onboard and secure up to five client devices, on Windows, Mac, iOS/iPadOS and Android."
  - "Servers need extra licenses: Defender for Business servers is limited to 60 server licenses per subscription."
  - "Microsoft 365 Business Premium includes Defender for Business. The standalone product is listed at $3.00 per user per month, paid yearly."
  - "Defender for Business does not support mixed licensing. A tenant that also has Defender for Endpoint Plan 2 defaults to the Defender for Business experience."
faq:
  - q: "Is Microsoft Defender for Business the same as Microsoft Defender Antivirus?"
    a: "No. Microsoft Defender Antivirus is the next-generation protection built into Windows. Defender for Business adds endpoint detection and response, automated investigation and remediation, vulnerability management and central management in the Microsoft Defender portal on top of it."
  - q: "Can I use Defender for Business next to a non-Microsoft antivirus?"
    a: "Technically yes, according to the Defender for Business FAQ. The risk is that real-time protection can be turned off on those devices, and such a device then appears as unprotected in the portal."
  - q: "What happens when my company grows past 300 users?"
    a: "Microsoft says Defender for Business is designed for up to 300 users and recommends a subscription that includes Defender for Endpoint for all users once you go beyond that. Examples are Microsoft 365 E3 or E5, or Defender for Endpoint Plan 1 or Plan 2 standalone."
  - q: "Can I test Defender for Business before buying it?"
    a: "Yes. Microsoft offers a one-month free trial. A credit card is required, and the trial converts to a paid subscription automatically unless you cancel it during the trial."
  - q: "Do I need Intune to use Defender for Business?"
    a: "No, Windows devices can be onboarded with a local script or Group Policy. Some settings, such as attack surface reduction rules and controlled folder access, must be configured in the Intune admin center, so Intune makes the product more complete."
---

Microsoft Defender for Business is an endpoint security product for small and medium-sized businesses with up to 300 users. It protects Windows, Mac, iOS and Android devices with next-generation antivirus, endpoint detection and response (EDR) and automated remediation, and it is managed in the Microsoft Defender portal. It is included in Microsoft 365 Business Premium or sold standalone, which Microsoft lists at $3.00 per user per month, paid yearly.

## What is Microsoft Defender for Business used for?

Defender for Business is used to protect a small company's laptops, desktops, phones and tablets without a dedicated security team. Microsoft builds it on Defender for Endpoint capabilities and adds wizard-driven configuration and default security policies, so no specialized security knowledge is required.

An endpoint is any device that connects to your business and can be attacked. Defender for Business covers Windows through components built into the operating system, and Mac, iOS/iPadOS and Android through apps. Windows servers and Linux servers can be protected too, but they need extra licenses.

The capabilities Microsoft lists for Defender for Business include:

- **Next-generation protection:** the antivirus and anti-malware engine.
- **Attack surface reduction:** controls that block common attack techniques.
- **Endpoint detection and response (EDR):** behavior-based detection with response actions, in an optimized form.
- **Automated investigation and remediation:** alerts are examined and fixed without manual work.
- **Automatic attack disruption:** containment of attacks in progress.
- **Vulnerability management (core capabilities):** missing updates and weak settings, ranked by risk.
- **Simplified firewall and antivirus configuration for Windows** and **monthly security summary reporting**.

For the EDR concept itself, see the [endpoint detection and response entity page](https://www.m365.fm/entity/endpoint-detection-and-response/).

## Microsoft Defender for Business vs Defender for Endpoint: what is the difference?

Defender for Business includes the features of Defender for Endpoint Plan 1, some features from Plan 2 and a few features unique to smaller businesses. Defender for Endpoint is the enterprise product for organizations of any size. The difference lies mainly in depth: some Plan 2 capabilities, such as extended data retention and advanced hunting, are missing.

| Capability | Defender for Business | Defender for Endpoint Plan 1 | Defender for Endpoint Plan 2 |
|---|---|---|---|
| Next-generation protection | Yes | Yes | Yes |
| Attack surface reduction | Yes | Yes | Yes |
| EDR | Yes (optimized) | No | Yes |
| Automated investigation and remediation | Yes | No | Yes |
| Vulnerability management (core capabilities) | Yes | No | Yes |
| Simplified firewall and antivirus configuration for Windows | Yes | No | No |
| Monthly security summary reporting | Yes | No | Yes |
| Six months of data retention, 30 days of advanced hunting | No | No | Yes |
| Designed for | Up to 300 users | Any size | Any size |

The practical gap is deep manual investigation. Plan 2 keeps six months of data and gives analysts 30 days of advanced hunting. A small business rarely has someone to do that work, which is why Defender for Business keeps the automated parts. The full enterprise picture is in [Microsoft Defender for Endpoint: what it is, plans, EDR, setup](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-defender-for-endpoint/).

My rule of thumb: under 300 users and no security analyst on staff, choose Defender for Business. If you have people who will hunt through raw telemetry, Plan 2 is worth the step up.

## How do you set up Microsoft Defender for Business?

Setup follows six steps in the Microsoft 365 admin center and the Microsoft Defender portal. A setup wizard guides you through them, but the wizard is optional and you can finish the steps on your own.

1. Get Defender for Business (standalone, trial or through Business Premium).
2. Add users and assign licenses.
3. Assign security roles and permissions for your security team.
4. Set up email notifications for alerts and new vulnerabilities.
5. Onboard devices.
6. Review the default security policies and settings.

The roles are easy to map in a small company. A Security Administrator can view and edit security settings and take action when threats are detected. A Security Reader can view reports but can't change settings. Email notifications reach the team even when nobody has the portal open, which matters when there is no security desk.

### How do you onboard devices to Defender for Business?

Windows 10 and 11 devices are onboarded with a local script, Group Policy or Microsoft Intune. Microsoft recommends onboarding up to 10 devices at a time with the local script. With Intune automatic enrollment, Windows devices are added as they enroll.

After onboarding, you can run the documented detection test on a Windows device. If it works, a new alert appears in the Defender portal within about 10 minutes. Run that test on the first device before you roll out further, so you know alerts and email notifications actually arrive.

## What are the limits of Microsoft Defender for Business?

The main limits are the 300-user design ceiling, five client devices per user license, separate server licensing and no mixed licensing with Defender for Endpoint Plan 2. These limits mostly decide which organizations the product fits.

- **Users:** designed for up to 300 users. Beyond that, Microsoft recommends a subscription that includes Defender for Endpoint for all users.
- **Devices:** up to five client devices per user license, with no minimum device requirement.
- **Servers:** Defender for Business servers is an add-on priced at $3 per server instance according to the Microsoft Learn FAQ, one license per Windows Server or Linux instance, with a maximum of 60 server licenses per subscription. With more than 60 servers, use Defender for Endpoint Server or Defender for Servers Plan 1 or Plan 2. Details are in [Defender for Servers plans, setup and licensing](https://www.m365.fm/community/u/mirko-p/blog/defender-for-servers-plans-setup-and-licensing/).
- **Mixed licensing:** a tenant with Defender for Business and Defender for Endpoint Plan 2 defaults to the Defender for Business experience. To switch, you license all users for Plan 2 and contact Microsoft Support.
- **Web content filtering:** only one uniform web filtering policy per organization.
- **Intune dependency:** attack surface reduction rules and controlled folder access must be configured in the Intune admin center. Custom ASR rules can't be created in Defender for Business itself.

## How much does Microsoft Defender for Business cost?

Microsoft lists the standalone Defender for Business at $3.00 per user per month, paid yearly, on its US product page. Microsoft 365 Business Premium includes Defender for Business at no extra charge.

Servers are not covered by user licenses. Defender for Business servers is a separate add-on, listed at $3 per server instance in the Microsoft Learn FAQ.

The standalone product is available to organizations with up to 300 users. According to the product page, Business Premium includes Defender for Business plus Intune Plan 1 to manage and secure devices.

If email and identity are already protected elsewhere and you only need device security, the standalone license fits. If you also need device management and email protection, compare it against [Microsoft 365 Business Premium](https://www.m365.fm/entity/microsoft-365-business-premium/) first, because the bundle covers those pieces in one license. The wider plan landscape is in [Microsoft 365 licensing explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-licensing-explained-business-enterprise-e3-e5-add-ons/).

## Sources

- [What is Microsoft Defender for Business? (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-business/mdb-overview)
- [Get Microsoft Defender for Business (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-business/get-defender-business)
- [Setup and configuration overview (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-business/mdb-setup-configuration)
- [Onboard devices to Defender for Business (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-business/mdb-onboard-devices)
- [Defender for Business FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-business/mdb-faq)
- [Microsoft Defender for Business product page (microsoft.com)](https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-business)
