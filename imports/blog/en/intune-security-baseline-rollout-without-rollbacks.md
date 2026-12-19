---
title: "Intune Security Baseline Rollout: How to Deploy Without Rollbacks"
summary: "Intune security baseline rollout without rollbacks: review defaults, pilot in rings, read per-setting reports and fix conflicts before you widen."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [intune, security-baselines, microsoft-defender-for-endpoint, device-compliance]
video: 3YcGCe6cD0Y
video_title: "Why Your Intune Security Rollouts Fail (And How to Fix It)"
video_date: 2026-11-25
keypoints:
  - "An Intune security baseline is a preconfigured group of Windows settings; Microsoft says its defaults are the most restrictive in almost all scenarios."
  - "As soon as you create a baseline profile, Intune pushes it to the assigned groups and applies it immediately, so the first assignment should be a pilot group."
  - "Removing a baseline assignment is not a clean undo: depending on the CSP, a setting can stay on the device at its last value (tattooing)."
  - "When two configuration profiles set the same setting to different values, Intune shows a conflict that you must resolve manually."
  - "Updating a current-format baseline to a new version creates a side-by-side profile without the old assignments or scope tags, so you must assign it and remove the old profile's assignments."
  - "My rule of thumb: a ring ends when exit criteria are met, not when a fixed number of days has passed."
faq:
  - q: "Should I assign Intune security baselines to user groups or device groups?"
    a: "Microsoft lets you deploy security baselines to groups of users or devices. For a staged rollout, device groups are easier to reason about, because each ring then maps to a known set of hardware."
  - q: "Can I use the Microsoft Defender for Endpoint baseline on Cloud PCs or VDI?"
    a: "Microsoft states that the Defender for Endpoint baseline is currently not recommended for virtual machines or VDI endpoints. For Windows 365 Cloud PCs, Microsoft offers a separate Windows 365 Security Baseline. Keep VDI and physical devices in separate assignment groups."
  - q: "Should I deploy a preview version of a security baseline?"
    a: "Microsoft doesn't recommend preview baselines in production because their settings might change during the preview. Test a preview in a lab or a small pilot ring only and plan to move to the released version."
  - q: "How quickly does a pilot device pick up a new baseline?"
    a: "Newly enrolled Windows devices check in very frequently at first, then about every eight hours. Devices are allowed one maintenance sync every 6.5 hours, so for a pilot it is faster to trigger a sync from the Company Portal app or a device sync in the Intune admin center."
---

An Intune security baseline rollout works when you treat the baseline as a starting design, not a switch: customize the defaults, pilot in a small ring, fix every error and conflict, then widen ring by ring. Rolling back is harder than it looks, because removed settings can stay on devices.

**Intune security baseline rollout in six steps:**

1. Review every default against your apps and devices.
2. Customize risky settings and document each exception.
3. Find other profiles and GPOs that manage the same settings.
4. Assign the profile to a small, representative pilot ring.
5. Read the per-setting report and resolve every Error and Conflict.
6. Widen ring by ring once exit criteria are met.

## What is an Intune security baseline?

An Intune security baseline is a preconfigured group of Windows settings that Microsoft recommends. You create it as a profile under **Endpoint security** > **Security baselines** in the Microsoft Intune admin center and can customize each setting before you assign it.

Microsoft states that "in almost all scenarios, the default settings in the security baselines are the most restrictive." It doesn't know about your label printer or your finance macros.

Baselines are separate products, such as the Security Baseline for Windows 10 and later, the Microsoft Defender for Endpoint baseline, Microsoft 365 Apps for Enterprise and the Microsoft Edge baseline. Treat each one as its own rollout.

## Why do Intune security baseline rollouts fail?

Most rollouts fail because the baseline is assigned broadly with default values, and the first feedback arrives as tickets. Three facts explain why:

- **It applies at once.** As soon as you create the profile, Intune pushes it to the assigned groups and applies it immediately.
- **Overlaps create conflicts.** Baselines often manage the same settings as other profiles. When two configuration profiles disagree, Intune shows a conflict that you must resolve manually.
- **Rollback is not an undo.** When a setting is no longer managed, it can stay at its last value. Windows settings are based on CSPs, and some CSPs keep the value (tattooing).

## How do you prepare a baseline before assigning it?

Read the settings list as a design document. For each risky setting, ask what it blocks, who uses it and how you would detect a problem.

| Area | Typical breakage | What to check first |
|---|---|---|
| Legacy authentication (for example NTLM) | Old apps, scanners and scripts stop authenticating | Inventory of line-of-business apps and devices |
| SMB signing and guest access | Old NAS or file server shares fail | Storage that can't negotiate signing |
| Credential protection | VPN clients, SSO and third-party agents misbehave | Vendor support statements |
| Printer driver installation | Technicians can't add printers | Branch and warehouse printers |
| Office macros (Microsoft 365 Apps baseline) | Business macros blocked | Finance and reporting workbooks |

Where a default breaks something you can't fix yet, change that one setting, write down why, name an owner and set a fix date. Microsoft supports customizing a baseline "to enforce only those settings and values you require."

Also map other sources of the same settings: settings catalog, endpoint security policies, older profiles and Group Policy. If you're still moving from GPOs, see [Group Policy vs Microsoft Intune](https://www.m365.fm/community/u/mirko-p/blog/group-policy-vs-intune-when-to-move-what-to-check/).

## How do you pilot an Intune security baseline rollout in rings?

Assign the customized profile to a small pilot ring that looks like your fleet. Microsoft's Windows 365 guidance puts it plainly: "it is always a good idea to test the security baseline on a pilot group."

A useful pilot covers each major hardware model, each department with unusual apps, a remote site and someone who travels. Give pilot users one fast feedback channel, such as a Teams chat.

My rule of thumb for exit criteria before the next ring opens:

- Delivery is high and every Error and Conflict has an explanation.
- Ticket volume from the ring is back to normal.
- Related Defender attack surface reduction (ASR) rules have been reviewed in audit mode.
- A named person signs off.

For ASR rules, Microsoft recommends **Audit** mode first in a ring 1 pilot, then reviewing the triggered events before you switch a rule to **Block** or **Warn**. With Defender for Endpoint Plan 2 or Microsoft Defender for Business, use the **Attack surface reduction rules report** in the Microsoft Defender portal.

## How do you monitor a baseline and fix conflicts?

Go to **Endpoint security** > **Security baselines**, select the baseline type, then open your profile. For current-format baselines (released from May 2023 on), the dashboard shows three reports:

- **Device and user check-in status**: details per device and setting.
- **Device assignment status**: each device's status, including **Pending**.
- **Per setting status**: how many devices report **Success**, **Error** or **Conflict** per setting. It has no drill-in, so filter **Device assignment status** by that status instead.

| Status | What it tells you | What to do |
|---|---|---|
| Success | The setting is applied | Nothing |
| Error | The setting failed to apply | Look for a pattern by model, OS build or site |
| Conflict | Another policy sets it differently | Fix the source profiles |
| Pending | No status returned yet | Normal early on; investigate if it persists |

To resolve a conflict, go to **Devices** > **All devices**, select the device, then **Device configuration**, the policy and the setting. The **Settings details** pane lists the source profiles. Edit them so only one profile owns the setting.

Be patient with the first numbers: Microsoft says data can take up to 24 hours to appear after you first assign a baseline, and up to six hours after later changes. A device that stays Pending for days is a device problem. For broader troubleshooting, see [Microsoft Defender and Intune misconfigurations](https://www.m365.fm/community/u/mirko-p/blog/defender-and-intune-common-misconfigurations-to-check/).

## What should you do when a baseline breaks something?

Fix the one setting, not the whole profile: change its value, document the exception and hold the next ring until the report confirms the fix. Unassigning the profile is not a reliable rollback, because unmanaged settings can stay at their hardened value.

## How do you update a security baseline version safely?

Treat a new baseline version as a new rollout. Existing profiles don't upgrade automatically. Their settings become read-only, but they keep working, and you can still edit name, description and assignments.

For current-format baselines, the update creates a new side-by-side profile, with or without your customizations. Microsoft notes that the update "doesn't apply the assignments from the older profile to this new profile," and scope tags aren't carried over either. Assign the new profile to the pilot ring first and remove the old profile's assignments as you go, or the two versions will conflict.

Older baselines change version in place: you can export the old settings to CSV first, and the updated profile redeploys to its assigned groups immediately.

## Sources

- [Security baselines overview (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/security-baselines/overview)
- [Manage security baseline profiles in Microsoft Intune](https://learn.microsoft.com/intune/intune-service/protect/security-baselines-configure)
- [Monitor security baselines and profiles in Microsoft Intune](https://learn.microsoft.com/en-us/intune/device-security/security-baselines/monitor-baselines)
- [Common questions and scenarios with policies and profiles in Intune](https://learn.microsoft.com/en-us/intune/device-configuration/troubleshoot-device-profiles)
- [Test attack surface reduction rules](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-deployment-test)
- [Deploy security baselines for Windows 365](https://learn.microsoft.com/en-us/windows-365/enterprise/deploy-security-baselines)
- [Security baselines entity on m365.fm](https://www.m365.fm/entity/security-baselines/)
