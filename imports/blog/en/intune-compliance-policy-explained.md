---
title: "Intune Compliance Policy Explained: What It Checks and Enforces"
summary: "An Intune compliance policy is a set of device rules that returns a compliant or not compliant verdict. Learn what it checks, what failing means and who blocks."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [intune, device-compliance, conditional-access, entra-id, bitlocker, microsoft-defender-for-endpoint]
video: hN_5yl4w8As
video_title: "Microsoft Intune Compliance Policies: The Ultimate Beginner's Guide"
video_date: 2026-12-04
keypoints:
  - "An Intune compliance policy is a set of rules and conditions that Intune uses to evaluate the configuration of managed devices."
  - "Intune compliance has two parts: tenant-wide compliance policy settings and platform-specific device compliance policies."
  - "A default compliance evaluation marks a device not compliant if it has no assigned policy, is not active, or its user lacks a valid Intune license."
  - "Every compliance policy includes the action Mark device non-compliant, scheduled at 0 days; other actions can run 0 to 365 days later."
  - "A compliance policy does not block access by itself. A Conditional Access policy that requires a compliant device does the blocking."
  - "Conditional Access is a Microsoft Entra capability included with Microsoft Entra ID P1 or P2."
faq:
  - q: "Is an Intune compliance policy the same as a configuration profile?"
    a: "No. A configuration profile sets things on the device, such as a Wi-Fi network or a password rule. A compliance policy checks the device against rules and reports a verdict. When both evaluate the same setting, Microsoft Learn says the compliance policy setting takes precedence."
  - q: "Can I use Intune compliance policies without Conditional Access?"
    a: "Yes. Intune still evaluates devices, shows the results in its reports and can run actions such as emails or a remote lock. What you lose is enforcement: without a Conditional Access policy that requires a compliant device, a noncompliant device can still reach email and files."
  - q: "How long does it take for a fixed device to become compliant again?"
    a: "The device has to check in with Intune and report its new state. Microsoft Learn notes that receiving, processing and reporting a policy can take up to 24 hours when the device is online. Until then, the old verdict stays in place."
  - q: "Which platforms support Intune compliance policies?"
    a: "Microsoft Learn lists Android device administrator, Android Enterprise, Android Open Source Project, iOS, Linux, macOS, Windows Holographic for Business and Windows. Each platform needs its own policy, because the available rules differ."
  - q: "Do devices with a device-only Intune license work with compliance and Conditional Access?"
    a: "They can be managed, but Microsoft Learn states that devices enrolled with a device license don't support Conditional Access, Intune app protection policies or user-based features such as email. Plan kiosks and shared scanners with that limit in mind."
---

An Intune compliance policy is a set of rules a managed device must meet, such as a minimum OS version, encryption or a password. Intune evaluates each device against those rules and reports one verdict: compliant or not compliant. The policy never blocks anyone itself. Microsoft Entra Conditional Access uses the verdict to allow or block email, Teams and files.

Already running policies? For the pitfalls, read [Intune compliance policies: common mistakes and fixes](https://www.m365.fm/community/u/mirko-p/blog/intune-compliance-policies-common-mistakes-and-fixes/).

## What is an Intune compliance policy?

Microsoft defines compliance policies as "sets of rules and conditions that are used to evaluate the configuration of managed devices." Managed means the device is enrolled in Intune, for example through the Company Portal app.

Intune compliance has two parts, and mixing them up causes most of the confusion:

- **Compliance policy settings** are tenant-wide. They act like a built-in policy that every device receives. You find them under **Endpoint security** > **Device compliance** > **Compliance policy settings**.
- **Device compliance policies** are platform-specific rules that you create and assign to groups of users or devices. Each platform needs its own policy.

The tenant-wide part has two settings. **Mark devices with no compliance policy assigned as** defaults to *Compliant*. **Compliance status validity period (days)** defaults to 30 days and accepts 1 to 120; a device that doesn't report within that period is treated as noncompliant.

On top of that, Intune runs a default evaluation. A device is noncompliant if any of these statements is false: the device has a compliance policy assigned, the device is active (in contact with Intune), and the enrolled user exists and has a valid Intune license.

## What does an Intune compliance policy check?

An Intune compliance policy checks device health, OS version and system security settings. The exact list depends on the platform. Windows has the longest list:

| Category | Example Windows rule | What it confirms |
|---|---|---|
| Device health | Require BitLocker | The OS volume is encrypted, so data is protected when the device is off |
| Device health | Require Secure Boot to be enabled on the device | The device boots to a factory trusted state |
| Device health | Require code integrity | Drivers and system files are validated when loaded into memory |
| Device properties | Minimum OS version | Devices below the version you set are flagged |
| System security | Require a password to unlock mobile devices | The device can't sit unlocked without a password |
| System security | Trusted Platform Module (TPM) | A TPM chip is present |
| System security | Firewall, Antivirus, Antispyware | Basic protection is turned on |
| Microsoft Defender for Endpoint | Require the device to be at or under the machine risk score | The device risk reported by [Microsoft Defender for Endpoint](https://www.m365.fm/entity/microsoft-defender-for-endpoint/) stays within your limit |

Mobile platforms add rules such as "not jailbroken or rooted" and a threat level from integrated threat management software. BitLocker status is measured at boot, so a freshly encrypted Windows device needs a restart before it shows as compliant.

My rule of thumb: start with four rules per platform (minimum OS version, encryption, password, jailbreak or Secure Boot) and add more only when you can explain to a user why the rule exists.

## How do you create an Intune compliance policy?

You create a compliance policy in the Microsoft Intune admin center under **Devices** > **Manage devices** > **Compliance** > **Create policy**. Pick a platform, then work through the tabs: **Basics**, **Compliance settings**, **Actions for noncompliance**, **Scope tags**, **Assignments** and **Review + create**. Expand a category and set each rule to require, or leave it unconfigured.

## What happens when a device is not compliant?

When a device fails a rule, Intune runs the actions for noncompliance in the policy. Every compliance policy includes **Mark device non-compliant**, set to 0 days, so the device is marked noncompliant immediately.

Optional actions depend on the platform:

- **Send email to end user** (all platforms, needs a notification message template)
- **Send push notification to end user** (Android device administrator, Android Enterprise and iOS/iPadOS)
- **Remotely lock the noncompliant device** (Android, iOS/iPadOS and macOS, not Windows)
- **Add device to retire list** (Android, iOS/iPadOS, macOS and Windows)

Each action can be scheduled from 0 to 365 days after noncompliance. Raising the schedule of the mark-noncompliant action creates a grace period in which users can fix the problem before they are blocked. The retire list doesn't wipe anything by itself: an admin must explicitly retire the devices on it. Retiring removes the device from Intune and removes company data.

My recommendation: send an email on day 0 that names the failing rule, and start blocking only after a short grace period. A clear email turns a helpdesk ticket into a self-service fix.

## Does an Intune compliance policy block access?

No. An Intune compliance policy only produces a verdict. Intune reports the compliance status to Microsoft Entra ID, and a [Conditional Access](https://www.m365.fm/entity/conditional-access/) policy with the grant control **Require device to be marked as compliant** uses it to allow or block access.

Conditional Access is a Microsoft Entra capability included with Microsoft Entra ID P1 or P2. Without such a policy, compliance is a report card: you see which devices are healthy and users get your notification emails, but a noncompliant device can still open the mailbox.

| Setup | What happens to a noncompliant device |
|---|---|
| Compliance policy only | Marked noncompliant, shown in reports, actions run; access is not blocked |
| Compliance policy + Conditional Access requiring a compliant device | Access to protected apps is blocked until the device is compliant again |
| No compliance policy assigned, default tenant setting | Treated as compliant and passes a compliance check |

That last row is why Microsoft says: if you use compliance policies with Conditional Access, change **Mark devices with no compliance policy assigned as** to *Not compliant*. Devices that never received a policy should not pass the check.

App-based Conditional Access is the second option: it allows only managed apps to reach corporate email and Microsoft 365 services, which suits personal phones. For the bigger picture, see [Microsoft Intune explained simply](https://www.m365.fm/community/u/mirko-p/blog/microsoft-intune-explained-simply/).

## Why is a fixed device still blocked?

Compliance is a snapshot, not a live feed. Intune learns a device's state when the device checks in, and Microsoft notes that a policy can take up to 24 hours to show in reports when the device is online.

Three more behaviors explain most "it should work now" tickets:

- **Errors keep the old state.** When a setting returns *Error*, the device keeps its previous compliance state for up to seven days before it becomes *Not compliant*, or *In grace period* if the policy has a grace period.
- **Shared devices show the last user.** Compliance reports show the status of the last user on the device.
- **Compliance beats configuration.** When a compliance policy and a device configuration profile evaluate the same setting, the compliance policy setting takes precedence. Between two compliance policies, the most restrictive setting applies.

If a single device stays noncompliant, work through [how to find the cause of an Intune non-compliant device](https://www.m365.fm/community/u/mirko-p/blog/intune-non-compliant-device-causes-and-fixes/).

## Sources

- [Device compliance policies in Microsoft Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview)
- [Configure actions for noncompliant devices in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/compliance/configure-noncompliance-actions)
- [Monitor device compliance (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/compliance/monitor-policy)
- [Windows compliance settings reference (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/compliance/ref-windows-settings)
- [Conditional Access and Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/overview)
- [Troubleshoot device profiles: compliance and configuration conflicts (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-configuration/troubleshoot-device-profiles)
- [Microsoft Intune licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/fundamentals/licensing)
