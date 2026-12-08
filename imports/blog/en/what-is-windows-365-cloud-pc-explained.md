---
title: "What Is Windows 365? Cloud PC Plans, Prices and Limits Explained"
summary: "Windows 365 explained: what a Cloud PC is, how Business, Enterprise, Flex and Reserve differ, which licenses Enterprise needs, current US list prices, default security settings and the limits to check before you buy."
status: approved
publish: true
author: mirko-p
date: 2026-12-03
render: v2
topics: [windows-365, windows-365-frontline, windows-app, intune, entra-id, azure-virtual-desktop]
video: Ut9CxU3GjtQ
video_title: "Windows 365 Explained: What is a Cloud PC and How Does it Work?"
video_date: 2026-10-21
keypoints:
  - "In Windows 365 Business and Enterprise, each user gets a personal Windows Cloud PC that runs in Microsoft's cloud and keeps its apps, files and settings between sessions."
  - "Business is capped at 300 users and has no policy management. Enterprise has no user cap and is managed with Intune."
  - "Enterprise users also need Windows Enterprise E3, Intune and Microsoft Entra ID P1, which are included in Microsoft 365 E3, E5, F3, A3, A5 and Business Premium."
  - "Clipboard, drive, USB and printer redirection are disabled by default for Cloud PCs."
  - "You can't switch a subscription between plans and keep the Cloud PC data, so choose the plan before rollout."
faq:
  - q: "What is Windows 365 in simple terms?"
    a: "Windows 365 is a Microsoft service that runs a full Windows desktop, called a Cloud PC, in Microsoft's cloud. In Business and Enterprise each user gets their own Cloud PC and connects to it from Windows, Mac, iOS, Android or a browser. Files, apps and settings stay on the Cloud PC, not on the device in front of them."
  - q: "What is the difference between Windows 365 Business and Enterprise?"
    a: "Business is for up to 300 users, needs no other Microsoft licenses and offers no policy management, monitoring or troubleshooting tools. Enterprise has no user limit, is managed through Intune with policies, custom images and Endpoint analytics, and requires Windows Enterprise E3, Intune and Entra ID P1 licenses for each user."
  - q: "How much does Windows 365 cost?"
    a: "On Microsoft's US pricing pages, a Cloud PC with 2 vCPUs, 8 GB RAM and 128 GB storage costs $36 per user per month on Business and $41 on Enterprise. A 4 vCPU, 16 GB machine costs $56 on Business and $66 on Enterprise. Prices vary by region and agreement."
  - q: "Is Windows 365 the same as Azure Virtual Desktop?"
    a: "No. Windows 365 is a fixed per-user subscription with one dedicated Cloud PC per user, and Microsoft runs the infrastructure. Azure Virtual Desktop runs in your own Azure subscription, supports multi-session hosts shared by many users and is billed by consumption, but you manage more of the setup yourself."
  - q: "Can I upgrade from Windows 365 Business to Enterprise?"
    a: "Not in place. Microsoft's Windows 365 FAQ says customers can't change an existing subscription between plans and keep their data. Moving to another plan means buying a new subscription and provisioning new Cloud PCs."
---

Windows 365 turns the PC into a subscription. Instead of a laptop that holds your apps and files, you get a Windows 365 Cloud PC: a complete Windows desktop that runs in a Microsoft data center and streams to whatever screen you're using. Close the session on your work laptop, open it again on an iPad, and the same desktop is waiting with the same document open.

This guide explains what a Cloud PC is, how the Windows 365 plans differ, what they cost, and which limits to check before you buy. Facts and prices come from Microsoft Learn and Microsoft's pricing pages, linked at the end.

## What a Windows 365 Cloud PC is

Microsoft describes Windows 365 as a cloud service that automatically creates Windows virtual machines, called Cloud PCs, for your users. Three properties matter in practice:

- **It's personal.** In Business, Enterprise and Government, each Cloud PC belongs to one user. Microsoft calls this a 1:1 relationship.
- **It's persistent.** In Business, Enterprise and Flex dedicated mode, the Cloud PC keeps installed apps, files and settings between sessions, like a physical PC. Flex shared mode deletes user data at sign-out.
- **It's device-independent.** Users connect through the [Windows App](https://www.m365.fm/community/u/mirko-p/blog/windows-app-the-single-client-for-azure-virtual-desktop-and-windows-365/) or in a browser at windows.cloud.microsoft (Business also lists windows365.microsoft.com), from Windows, Mac, iOS, Android or a web browser.

Because the desktop lives in the cloud, the device becomes replaceable. A lost or broken laptop no longer means lost work.

## The Windows 365 plans

Which plan fits depends on how many users you have and how much control you need.

| Plan | Who it's for | Key facts |
|---|---|---|
| Business | Smaller organizations | Up to 300 users per tenant, no other Microsoft licenses required, no policy management |
| Enterprise | Organizations that manage devices with Intune | No user cap, Intune policies, custom images, Endpoint analytics, own network optional |
| Flex (formerly Frontline) | Shift and part-time workers | Dedicated mode: one license covers up to three Cloud PCs used one at a time. Shared mode: one Cloud PC shared by a group |
| Reserve | Backup desktop for emergencies | Annual license with up to 10 days of Cloud PC access per user per year |
| Government | US government agencies | Available in the United States only |

**Business** is the simple option. You assign a license in the Microsoft 365 admin center and Microsoft builds the Cloud PC with default settings. The Windows 365 comparison page on Microsoft Learn lists policy management, monitoring and troubleshooting as not supported, and app deployment only if you also have an Intune license.

**Enterprise** is the plan for organizations that already manage devices with Intune. Cloud PCs show up in Intune next to physical devices, so you can use the same compliance policies, configuration profiles and app deployments. For the Intune side, see [Microsoft Intune Explained Simply](https://www.m365.fm/community/u/mirko-p/blog/microsoft-intune-explained-simply/).

**Flex** fits workers who don't need a desktop all day. Only one session per license can be active at a time. Our comparison of [Windows 365 Frontline and Enterprise](https://www.m365.fm/community/u/mirko-p/blog/windows-365-frontline-vs-windows-365-enterprise-shift-work-and-cost/) goes into the cost model.

## Licenses Enterprise needs

The Windows 365 Enterprise license is not the whole bill. Microsoft Learn states that users must have licenses for **Windows Enterprise E3, Intune and Microsoft Entra ID P1** in addition to Windows 365. Flex has the same requirement.

According to the Windows 365 FAQ, these prerequisites are included in Microsoft 365 Business Premium, F3, E3, E5, A3 and A5. Check what your users already have before you price a rollout.

## What it costs

Windows 365 costs a flat monthly fee per user, and the size of the Cloud PC sets the price. These are the US list prices on Microsoft's compare pages (monthly, per user):

| Cloud PC size | Business | Enterprise |
|---|---|---|
| 2 vCPU, 8 GB RAM, 128 GB | $36.00 | $41.00 |
| 4 vCPU, 16 GB RAM, 128 GB | $56.00 | $66.00 |

Prices differ by region, currency and agreement, so treat these as a guide, not a quote. Business Cloud PCs include a monthly outbound data allowance: the FAQ lists 20 GB for the 2 vCPU sizes, 40 GB for 4 vCPU and 70 GB for 8 vCPU. Enterprise Cloud PCs on your own network pay Azure bandwidth rates instead.

## Security defaults that matter

A Cloud PC keeps company data in Microsoft's data center instead of on the user's device. Microsoft Learn states that **clipboard, drive, USB and printer redirections are disabled by default** for Cloud PCs. A contractor working from a personal laptop can't copy files out or plug in a USB stick unless an admin allows it.

On Enterprise, you can apply Conditional Access policies in Microsoft Entra ID and compliance policies in Intune, and with an E5 license Microsoft Defender for Endpoint, the same way you protect physical devices. My recommendation: decide which redirections each user group really needs before rollout. Turning clipboard redirection on for everyone undoes much of the data protection.

## Limits to check before you buy

- **No plan switching with data.** The FAQ states that you can't change an existing subscription between Windows 365 plans and keep the data. If you start on Business and later need Intune policies, you provision new Cloud PCs on Enterprise.
- **Business hibernation.** Business Cloud PCs hibernate after more than an hour of inactivity, so the next sign-in takes longer. Tell users before they file a ticket.
- **Region and latency.** The Cloud PC runs in an Azure region. The farther users are from it, the more lag they notice. Test from where people actually work.
- **Availability.** Windows 365 is available worldwide except China and embargoed countries, and the Government plan is US only.
- **Offline work.** A Cloud PC needs a network connection. People who work offline or need local high-end graphics hardware still need a capable physical device.

## Windows 365 or Azure Virtual Desktop

Both deliver Windows from Microsoft's cloud through the same Windows App. Windows 365 gives each user a dedicated machine at a predictable monthly price, and Microsoft runs the infrastructure. Azure Virtual Desktop runs in your own Azure subscription, supports multi-session hosts shared by several users and is billed by usage. That can cost less for pooled or shift-based work, but your team manages more of it. Our guide [AVD or Windows 365: how to choose](https://www.m365.fm/community/u/mirko-p/blog/avd-or-windows-365-how-to-choose-between-them/) compares both in detail.

My rule of thumb: if a person needs their own Windows desktop every working day and you want a fixed price, start with Windows 365. If many users can share hosts or only work a few hours a day, price Azure Virtual Desktop as well.

## Related

- [Windows 365](https://www.m365.fm/entity/windows-365/)
- [Azure Virtual Desktop](https://www.m365.fm/entity/azure-virtual-desktop/)
- [Intune](https://www.m365.fm/entity/intune/)

## Sources

- [What is Windows 365? (Microsoft Learn)](https://learn.microsoft.com/windows-365/overview)
- [Windows 365 requirements (Microsoft Learn)](https://learn.microsoft.com/windows-365/enterprise/requirements)
- [Compare Windows 365 Business and Enterprise (Microsoft Learn)](https://learn.microsoft.com/windows-365/business-enterprise-comparison)
- [What is Windows 365 Flex? (Microsoft Learn)](https://learn.microsoft.com/windows-365/enterprise/introduction-windows-365-flex)
- [Manage RDP device redirections for Cloud PCs (Microsoft Learn)](https://learn.microsoft.com/windows-365/enterprise/manage-rdp-device-redirections)
- [Windows 365 FAQ (Microsoft)](https://www.microsoft.com/windows-365/faq)
- [Windows 365 Business plans and pricing (Microsoft)](https://www.microsoft.com/windows-365/business/compare-plans-pricing)
- [Windows 365 Enterprise plans and pricing (Microsoft)](https://www.microsoft.com/windows-365/enterprise/compare-plans-pricing)
- [Windows 365 Reserve (Microsoft)](https://www.microsoft.com/windows-365/reserve)
- [Windows 365 Flex for Frontline (Microsoft)](https://www.microsoft.com/windows-365/frontline)
