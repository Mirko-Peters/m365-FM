---
title: "What Is Windows Autopatch? How It Works, Licenses and Limits"
summary: "Windows Autopatch is a cloud service in the Intune admin center that rolls out Windows, Microsoft 365 Apps, Edge and Teams updates in rings and reports results."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [windows-autopatch, intune, intune-update-rings, microsoft-365-business-premium, windows-11]
video: sqEJxqF3fVs
video_title: "What is Windows Autopatch? The Future of IT Patch Management"
video_date: 2026-12-04
keypoints:
  - "Windows Autopatch is a cloud service that automates Windows, Microsoft 365 Apps for enterprise, Microsoft Edge and Microsoft Teams updates."
  - "Autopatch is managed in the Microsoft Intune admin center and requires devices to be enrolled in Intune or co-managed first."
  - "Every Autopatch group has a Test and a Last ring that can't be renamed or removed, supports up to 15 rings, and a tenant can hold up to 300 groups."
  - "Devices must be corporate-owned and must have communicated with Intune in the last 28 days. Windows BYOD devices are blocked."
  - "Readiness checks run once a day after registration, and Windows Update policies set by Group Policy are not supported."
  - "Microsoft states 95% quality update and 90% Microsoft 365 Apps coverage as aims, not guarantees."
  - "Business Premium, A3+, E3+ and F3 get the feature set; support requests to the Autopatch engineering team are limited to E3+ and F3."
faq:
  - q: "Does Windows Autopatch cost extra?"
    a: "Microsoft lists it as part of existing licenses: Microsoft 365 Business Premium, Windows Education A3 or A5, Windows Enterprise E3 or E5 (included in Microsoft 365 F3, E3 or E5) and the E3 or E5 VDA licenses. Microsoft Entra ID P1 or P2 and Intune are also required, which these bundles usually include."
  - q: "Do devices need to be reset to join Windows Autopatch?"
    a: "No. Microsoft Learn says registration is transparent for end users because it doesn't require a device reset. Devices are registered when you assign their Entra group to an Autopatch group or policy. If you're new to Autopatch, it can take up to 48 hours before devices appear as Registered in the Autopatch groups membership report."
  - q: "Can Windows Autopatch manage Configuration Manager devices?"
    a: "Only co-managed ones. Configuration Manager-only devices aren't supported. The device must be cloud-attached, and at least the Windows Update policies and Device configuration workloads must point to Intune or Pilot Intune."
  - q: "Are LTSC devices supported?"
    a: "Partly. Microsoft supports LTSC devices for the Windows quality updates workload only, and feature updates aren't offered to them. Pro, Enterprise, Education, Pro Education, Pro for Workstations and IoT Enterprise editions on the General Availability Channel are supported."
  - q: "Does Autopatch need diagnostic data?"
    a: "Scheduling works without it, but the deployment protections tailored to your device population need diagnostic data at the Required level at minimum. Microsoft recommends Optional for Windows 11 and Enhanced for Windows 10 to get the full benefit."
---

Windows Autopatch is a Microsoft cloud service that automates updates for Windows, Microsoft 365 Apps for enterprise, Microsoft Edge and Microsoft Teams. It runs inside the Microsoft Intune admin center, releases updates to devices in deployment rings, checks every device's readiness daily and reports which devices are up to date. It doesn't cost extra because it's included in Microsoft 365 Business Premium, A3+, E3+ and F3 licenses.

In short, Autopatch decides the rollout order, checks device health and reports the result. You still own Intune, the device groups and how fast each ring moves. The sections below cover how it works, which devices qualify, the licenses and the limits.

## What is Windows Autopatch and what does it update?

Windows Autopatch is a managed update layer on top of Microsoft Intune. Microsoft Learn describes it as a cloud service that automates Windows, Microsoft 365 Apps, Edge and Teams updates "to improve security and productivity across your organization."

| Workload | What Autopatch does |
|---|---|
| Windows quality updates | Monthly security and reliability updates. Aims to keep at least 95% of Up to Date devices on the latest quality update |
| Windows feature updates | Controlled rollout of annual Windows feature updates |
| Hotpatch | Installs Monthly B security updates without a restart |
| Drivers and firmware | Lets you manage and control driver and firmware updates |
| Microsoft 365 Apps for enterprise | Aims to keep at least 90% of eligible devices on a supported Monthly Enterprise Channel version |
| Microsoft Edge and Teams | Progressive Edge rollouts on Stable, standard automatic channel for Teams |

Both percentages are stated as aims. Treat them as a benchmark for your own reports, not as a service-level agreement.

## How does Windows Autopatch work with Intune?

Autopatch doesn't replace Intune. A device must already be enrolled in Intune, with Intune as the MDM authority or co-management turned on, before Autopatch registers it.

When you create or edit an Autopatch group, the service uses Microsoft Graph to create Microsoft Entra groups and assign the update policies. Intune then delivers those policies to devices. The policies are the same kinds you know from [Intune update rings](https://www.m365.fm/entity/intune-update-rings/) and feature update policies, which is why it helps to understand [how feature update policies and ring schedules interact](https://www.m365.fm/community/u/mirko-p/blog/intune-feature-update-policy-ignores-update-ring-schedule/) before you hand control to the service.

My rule of thumb: if your update rules fit a few groups with different speeds, Autopatch saves you the policy plumbing. If you need hand-built schedules per device type and hour, stay with plain Intune policies.

## What are Autopatch groups and deployment rings?

An Autopatch group is a logical container that bundles Microsoft Entra device groups with update policies. Deployment rings inside it control the order in which devices receive an update.

- **Test and Last rings** exist in every group. You can't rename or remove them. Without other rings, Test is the pilot and Last is production.
- **At least two rings** are required. A single-ring group isn't supported.
- **Up to 15 rings** per Autopatch group, and **up to 300 Autopatch groups** per tenant.
- **Dynamic distribution** spreads devices from one or more device groups across rings by percentage. **Assigned distribution** puts one Entra device group into one ring. Combining both types isn't supported in the Test and Last rings, which each take a single Microsoft Entra group at a time.
- **User-based Entra groups aren't supported.** Create device-based groups first and avoid overlapping membership between groups.

My recommendation: start with one group and three or four rings, and add groups only where a department truly needs a different pace, such as finance on a slower track or shared kiosks on a faster one.

## Which devices can Windows Autopatch manage?

Corporate-owned Windows 10 and Windows 11 devices that are enrolled in Intune (or co-managed) and online. The prerequisites page lists the rules:

- Devices must be corporate-owned. Windows BYOD devices are blocked during the prerequisite checks.
- Devices must have communicated with Intune in the last 28 days.
- Configuration Manager-only devices aren't supported. Co-managed devices need the Windows Update policies and Device configuration workloads on Intune or Pilot Intune.
- Supported editions are Pro, Education, Enterprise, Pro Education, Pro for Workstations and IoT Enterprise on the General Availability Channel. LTSC gets quality updates only.

If you're new to Autopatch, it can take up to 48 hours before devices appear as Registered. Registration doesn't reset the device.

## What do the readiness checks look for?

After registration, readiness checks run once a day on each device. They verify the Windows build, architecture and edition, that Windows Update policies come from Intune, and that the device reaches the Autopatch, Teams and Edge endpoints and the internet.

Two checks catch most legacy setups: Windows Autopatch doesn't support Windows Update policies set by Group Policy, and it doesn't support Office update policies set by Group Policy either. Clean those GPOs up before onboarding.

Registered devices show as **Ready** or **Not Ready**. Devices that didn't register show as **Not registered**, for example with the substatus **Prerequisites failed** or **Excluded** for devices removed from the service. After you fix a problem, it can take up to 24 hours for the device to appear as Ready.

## Which licenses include Windows Autopatch, and does it cost extra?

Microsoft Learn lists Microsoft 365 Business Premium, Windows 10/11 Education A3 or A5, Windows 10/11 Enterprise E3 or E5 (included in Microsoft 365 F3, E3 or E5) and the Enterprise E3 or E5 VDA licenses. You also need Microsoft Entra ID P1 or P2 and Intune.

| License | Feature set | Support requests to Autopatch engineering |
|---|---|---|
| Business Premium, A3+ | Yes | No |
| E3+, F3 | Yes | Yes |

If your tenant has one of these licenses and you never looked at Autopatch, you may already be entitled to it.

## How do you see whether Autopatch is working?

Use the reports under **Reports > Windows Autopatch > Windows quality updates** in the Intune admin center. The quality update status report shows each device as Up to date, In progress or Not up to date, with a separate Readiness column. The data refreshes every four hours, so a fix you made a moment ago won't show at once.

## What can't Windows Autopatch do?

- It doesn't cover third-party apps. Its workloads are Windows, Microsoft 365 Apps for enterprise, Edge and Teams.
- It doesn't work without Intune.
- It doesn't manage personal Windows devices.
- Its population-based deployment protections need diagnostic data at the Required level at minimum.

For broader context, see the [Windows Autopatch](https://www.m365.fm/entity/windows-autopatch/) and [Microsoft Intune](https://www.m365.fm/entity/intune/) entity pages.

## Sources

- [What is Windows Autopatch? (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview)
- [Windows Autopatch prerequisites (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites)
- [Windows Autopatch groups overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-groups-overview)
- [Device registration overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-device-registration-overview)
- [Post-device registration readiness checks (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-post-reg-readiness-checks)
- [Quality update status report (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/monitor/windows-autopatch-windows-quality-update-status-report)
