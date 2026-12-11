---
title: "What Is Windows Update for Business? Now Called Client Policies"
summary: "Windows Update for Business, now called Windows Update client policies, is a free set of Windows controls that decide which updates install and when."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [windows-update-for-business, intune-update-rings, windows-autopatch, intune, windows-server-update-services, windows-11]
video: Un5r4dw7Q_E
video_title: "Windows Update for Business: The Ultimate Beginner's Guide"
video_date: 2026-12-01
keypoints:
  - "Windows Update for Business is now documented on Microsoft Learn as Windows Update client policies. The policies themselves still exist and work as before."
  - "Windows Update client policies are free on Windows 10 and 11 Pro, Pro for Workstations, Education and Enterprise, including Enterprise LTSC."
  - "Feature updates can be deferred up to 365 days and quality updates up to 30 days. A problematic update can be paused for 35 days from a start date."
  - "Microsoft recommends deadlines of 1 day for quality and 2 days for feature updates, and grace periods of 2 and 7 days."
  - "Deferral plus deadline plus grace period should not exceed 7 days for quality updates, according to Microsoft's update policy guidance."
  - "The old overview page of the Windows Update for Business deployment service now leads to Windows Autopatch. Intune feature update policies need a Windows license with the Autopatch entitlement."
  - "For Windows updates, Group Policy settings take precedence over MDM settings, so leftover GPOs can override Intune update rings."
faq:
  - q: "Is Windows Update for Business being retired?"
    a: "No. Microsoft renamed the documentation to Windows Update client policies, and the deferral, deadline and pause policies are still supported. What changed is the separate cloud deployment service: its old overview page on Microsoft Learn now leads to the Windows Autopatch overview, and Intune feature update policies require the Autopatch entitlement."
  - q: "Do I need Intune to use Windows Update client policies?"
    a: "No. The policies exist as Group Policy, as Configuration Service Provider (CSP) settings for any MDM, and as cloud policies in Intune. Microsoft notes that not every policy is available in every format. Intune is the most common choice because update rings bundle the settings per device group."
  - q: "Do Windows Update client policies work on Windows Home?"
    a: "No. Microsoft lists Pro, Pro for Workstations, Education and Enterprise editions, including Enterprise LTSC and IoT Enterprise. Feature update deferral doesn't apply to LTSC devices, because LTSC doesn't receive annual feature updates."
  - q: "What happens to WSUS now?"
    a: "Microsoft lists the WSUS server role as removed in Windows Server 2028, which is still in preview, so the plans can change before release. WSUS stays available and supported in earlier releases, including Windows Server 2025, for each release's support lifecycle. For internet-connected Windows clients, Microsoft's direction is cloud-based update management with client policies and Autopatch."
  - q: "Why does a device ignore its deadline?"
    a: "Usually because it is rarely on or rarely online. Microsoft says a device generally needs to be active and connected to the internet for at least 6 hours, including 2 hours of continuous activity, to complete an update. A device that can't reach the internet can't determine the publish date, so the deadline can't be enforced."
---

Windows Update for Business is a free set of policies built into Windows that decides which updates a device installs and when. Microsoft Learn now calls it Windows Update client policies. Devices download updates directly from Windows Update, and you control timing with deferrals, deadlines, grace periods and pauses, usually per device group in Intune.

If you search for Windows Update for Business and land on a Microsoft Learn page titled Windows Update client policies, you are in the right place. It is not a product you buy, a server you run or a separate edition of Windows, just a set of update policies.

## What is Windows Update for Business called now?

Windows Update for Business is the former name of Windows Update client policies. Microsoft states the feature "was formerly known as Windows Update for Business", and both names describe the same policies.

The policies are free on Windows 10 and Windows 11 Pro (including Pro for Workstations), Education and Enterprise, including Enterprise LTSC, IoT Enterprise and IoT Enterprise LTSC. You can deliver them through Group Policy, through CSP settings in any MDM, or through Intune.

Two things changed around the name, and they matter if you read older guides:

| Item | Status (December 2026) | What to use |
|---|---|---|
| Windows Update client policies (deferral, deadline, grace period, pause) | Supported, renamed from Windows Update for Business | Intune update rings, Group Policy or CSP |
| Windows Update for Business deployment service | Old overview page now leads to Windows Autopatch | Autopatch, or Intune feature update and quality update policies |
| Windows Update for Business reports | Available in Azure Commercial | Azure portal with a Log Analytics workspace |
| WSUS | Listed as removed in Windows Server 2028 (preview), supported in earlier releases | Cloud update management for connected clients |

If a blog post tells you to "enroll in the Windows Update for Business deployment service", treat it as outdated. The old deployment service overview on Microsoft Learn now leads to [Windows Autopatch](https://www.m365.fm/entity/windows-autopatch/), and the Intune feature update policy lists a Windows license with the Autopatch entitlement as a requirement.

## What updates does Windows Update for Business control?

It controls four update types: feature updates, quality updates, driver updates and Microsoft product updates.

- **Feature updates** change the Windows version, for example from 25H2 to 26H2. They carry the most risk because they change how Windows looks and behaves. They don't apply to LTSC devices.
- **Quality updates** are the cumulative monthly security and reliability fixes. Because they are cumulative, a device that missed a month catches up with one install.
- **Driver updates** are on by default. You can turn them off.
- **Microsoft product updates** are off by default. Click-to-Run Office installations can't be updated through these policies.

My rule of thumb: treat quality updates as a security task with short timelines, and feature updates as a change project you test first. For what a current feature update changes, see the [Windows 11 26H2 admin checklist](https://www.m365.fm/community/u/mirko-p/blog/windows-11-26h2-whats-new-admin-checklist/).

## How do deferrals, deadlines and grace periods work?

Three settings do most of the work. The deferral delays when a device is offered an update, the deadline forces the install, and the grace period gives the user time before a forced restart.

| Setting | What it does | Limit or Microsoft recommendation |
|---|---|---|
| Feature update deferral | Delays the offer after release | Up to 365 days; Microsoft's velocity guidance recommends 0 |
| Quality update deferral | Delays the monthly fix | Up to 30 days; about 2–3 days maximum for a test ring |
| Deadline | Days until install is enforced | 1 day (quality), 2 days (feature) |
| Grace period | Days before a forced restart | 2 days (quality), 7 days (feature) |
| Pause | Emergency stop for a bad update | 35 days from a chosen start date |

Microsoft's guidance is explicit: deferral plus deadline plus grace period should not exceed 7 days for quality updates. A longer window leaves devices exposed to a known vulnerability.

The deadline is counted from when the device first discovered the update through a scan, and the grace period starts once a restart is pending. Microsoft also recommends allowing automatic restarts and letting Windows pick the least disruptive restart time.

## What are update rings in Windows Update for Business?

An update ring is a group of devices that gets the same timing settings. In Intune, an update ring policy assigned to a group carries the deferral, deadline and grace period values. See the [Intune update rings](https://www.m365.fm/entity/intune-update-rings/) entity for the policy itself.

A common starting pattern has three rings:

1. **IT ring**: a handful of admins, no deferral.
2. **Pilot ring**: volunteers from several departments, a few days of deferral.
3. **Broad ring**: everyone else, still inside the 7-day quality window.

My recommendation: add a pilot member from every team that runs a critical line-of-business app. The goal is to fail small, on a few devices, before the whole company notices.

Feature updates are often handled by a separate Intune feature update policy. That policy can lock devices to a Windows version, while deferrals and pauses in the ring can still delay it. Microsoft therefore recommends a feature deferral of 0 days in rings that also get a feature update policy. The details are in [why a feature update policy ignores the update ring schedule](https://www.m365.fm/community/u/mirko-p/blog/intune-feature-update-policy-ignores-update-ring-schedule/).

## When should you use Windows Autopatch instead?

Use Windows Autopatch when you want Microsoft to orchestrate rings and rollouts instead of building every policy yourself. Autopatch is a cloud service that automates updates for Windows, Microsoft 365 Apps for enterprise, Microsoft Edge and Microsoft Teams.

Autopatch doesn't replace the client policies. It builds on them: Autopatch groups combine Microsoft Entra groups with update ring and feature update policies. Since April 2025, Microsoft has made Autopatch features available to Business Premium and A3 or higher licenses. Hotpatch, managed through Autopatch, installs monthly security updates on eligible devices without a restart.

In practice, small teams without a dedicated update admin gain the most from Autopatch. Large organizations with strict change windows often keep manual rings for some groups.

## Why do devices still miss updates with Windows Update for Business?

Update policies can't patch a device that is rarely on or rarely online. Microsoft says a device generally needs to be active and connected to the internet for at least 6 hours, including 2 hours of continuous activity, to complete an update.

Watch for these common pitfalls:

- **Conflicting policies.** For Windows updates, Group Policy takes precedence over MDM. Old GPOs can quietly override Intune rings.
- **Legacy settings.** Microsoft warns that leaving older deadline policies enabled next to the current deadline policy causes conflicting behavior.
- **Reporting gaps.** Windows Update for Business reports covers Microsoft Entra joined Windows 10 and 11 devices in Azure Commercial only. It isn't available for GCC High or US Department of Defense customers.

Update policies solve a scheduling problem. They don't replace backups, strong sign-in or the rest of your device security.

## Sources

- [What are Windows Update client policies? (Microsoft Learn)](https://learn.microsoft.com/windows/deployment/update/waas-manage-updates-wufb)
- [Windows Update client policies overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-client-policies)
- [Policies for update compliance, activity, and user experience (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/update/update-policies)
- [Enforce compliance deadlines for updates (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-compliancedeadlines)
- [Windows Update for Business reports overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/update/wufb-reports-overview)
- [What is Windows Autopatch? (Microsoft Learn)](https://learn.microsoft.com/windows/deployment/windows-autopatch/overview/windows-autopatch-overview)
- [Windows Autopatch prerequisites (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/prepare/windows-autopatch-prerequisites)
- [Feature updates for Windows in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-updates/windows/feature-updates)
- [Features removed or no longer developed in Windows Server (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server)
