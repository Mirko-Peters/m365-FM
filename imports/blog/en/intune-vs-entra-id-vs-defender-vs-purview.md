---
title: "Intune vs Entra ID vs Defender vs Purview: Who Does What"
summary: "Intune vs Entra ID vs Defender vs Purview: Intune manages and checks devices, Entra ID decides access, Defender scores risk, Purview protects data."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [intune, entra-id, microsoft-defender-for-endpoint, purview, conditional-access]
video: Vh8y7T5HfmA
video_title: "Microsoft Intune   A Simple Guide to Modern Device and Access Management in Microsoft 365"
video_date: 2026-10-29
keypoints:
  - "Intune evaluates devices with compliance policies and reports the compliance status to Microsoft Entra ID."
  - "Conditional Access is a Microsoft Entra technology. It blocks or allows access with the grant control Require device to be marked as compliant."
  - "Device-based Conditional Access requires a Microsoft Entra ID P1 or P2 license."
  - "Defender for Endpoint sends a device risk level to Intune. A compliance policy can mark devices above a chosen machine risk score as noncompliant."
  - "Microsoft's Zero Trust guidance says only Intune manages devices. Defender and Purview receive onboarding, not management."
  - "Devices onboarded to Defender for Endpoint are also onboarded for Microsoft Purview features such as Endpoint DLP."
faq:
  - q: "Can I use Conditional Access without Intune?"
    a: "Yes, for conditions such as users, locations, sign-in risk or MFA. The grant control Require device to be marked as compliant needs a compliance status, and Microsoft Learn describes Intune as the service that evaluates the device and reports that status to Microsoft Entra ID."
  - q: "Where do I create a device-based Conditional Access policy, in Intune or in Entra?"
    a: "Either place opens the same thing. Microsoft Learn says the Conditional Access node in the Intune admin center is the same node you access from Microsoft Entra ID. The policy itself is a Microsoft Entra policy and starts in Report-only mode by default."
  - q: "Which machine risk score should I require in the compliance policy?"
    a: "Microsoft Learn recommends Low for most organizations. Low allows low-level threats and blocks medium and high ones. Clear is the most secure value and blocks any detected threat, while High only reports and blocks nothing."
  - q: "Does Defender risk also work on personal phones that are not enrolled?"
    a: "Yes, on iOS/iPadOS and Android. App protection policies have a Conditional launch setting called Max allowed device threat level, with Block access or Wipe data as the action. It works for enrolled and unenrolled devices once the Defender connection for app protection evaluation is turned on."
  - q: "What happens if a device stops reporting compliance?"
    a: "Intune uses a compliance status validity period, 30 days by default and configurable from 1 to 120 days. If a device doesn't report its status within that period, Intune treats it as noncompliant, and Conditional Access then blocks it where compliance is required."
---

Intune vs Entra ID vs Defender vs Purview comes down to four jobs. Intune manages devices and apps and decides whether a device is compliant. Microsoft Entra ID knows who the user is and, through Conditional Access, allows or blocks access. Defender for Endpoint detects threats and reports device risk. Purview protects and governs the data itself.

"Defender" in this comparison means Microsoft Defender for Endpoint, the part of the Defender family that protects devices and connects to Intune. The confusion is understandable, because the four admin centers link into each other and a single sign-in can touch all of them. Below is the split of responsibilities that Microsoft documents, plus the order in which I connect them.

## Intune vs Entra ID vs Defender vs Purview: which service does what?

Each service owns one decision, and access works only when the signals flow between them. Microsoft's Zero Trust device guidance is explicit: "only Intune is managing devices." Defender and Purview receive onboarding, not management.

| Question | Service that answers it | How it shows up |
|---|---|---|
| Is this device configured the way we require? | Microsoft Intune | Compliance policies, configuration profiles |
| Who is signing in, and may they reach this app now? | Microsoft Entra ID | Conditional Access policies |
| Is this device under attack right now? | Microsoft Defender for Endpoint | Device risk level sent to Intune |
| Is this content allowed to leave the device? | Microsoft Purview | Endpoint DLP and sensitivity labels |
| How do company files stay inside work apps on a personal phone? | Intune app protection | MAM policies without enrollment |

None of the four replaces another. Without Intune, Entra ID has no compliance status to check. Without Entra ID Conditional Access, an Intune compliance result blocks nothing. Without Defender, compliance ignores active threats. Without Purview, a compliant device can still leak sensitive files.

If you need a primer on Intune itself first, start with [Microsoft Intune explained simply](https://www.m365.fm/community/u/mirko-p/blog/microsoft-intune-explained-simply/).

## How do Intune and Entra ID work together?

Intune checks the device; Entra ID enforces the access decision. Microsoft Learn describes two phases: device compliance policies in Intune evaluate managed devices, and "Intune reports that compliance status to Microsoft Entra ID." A Conditional Access policy in Entra then uses that signal.

When a device enrolls in Intune, it registers in Microsoft Entra ID. If a Conditional Access policy uses the grant control **Require device to be marked as compliant**, the compliance status decides whether email and other organization resources open.

Facts that matter in practice:

- Conditional Access is a Microsoft Entra technology. The Conditional Access node in the Intune admin center (**Endpoint security** > **Conditional Access**) is the same node you see in Entra.
- Device-based Conditional Access requires a **Microsoft Entra ID P1 or P2** license.
- New policies start in **Report-only** mode.
- Devices with no compliance policy assigned are marked **Compliant** by default. Microsoft recommends switching this to **Not compliant** when you rely on Conditional Access.

My rule of thumb: Intune never blocks a sign-in on its own. If a noncompliant device still reaches Exchange Online, look at the Conditional Access policy before you look at Intune.

## How does Defender for Endpoint feed into Intune?

Defender for Endpoint scores device risk, and Intune turns that score into a compliance result. Microsoft documents four steps: connect the services, onboard devices with an Intune policy, set an acceptable risk level in a compliance policy, and block noncompliant devices with Conditional Access.

You turn on the connection in the Intune admin center under **Endpoint security** > **Defender for Endpoint**, and in the Defender portal under **System** > **Settings** > **Endpoints** > **General** > **Advanced features**, where you set **Intune connection** to **On**. The connection status in Intune can take up to 15 minutes to show as **Enabled**.

In the compliance policy, the setting **Require the device to be at or under the machine risk score** accepts four values:

| Value | What it blocks |
|---|---|
| Clear (most secure) | Any detected threat |
| Low | Medium and high threats |
| Medium | High threats only |
| High (least secure) | Nothing, reporting only |

Microsoft recommends **Low** for most organizations. The result is automatic containment: Defender classifies a device as high risk, Intune marks it noncompliant, and Conditional Access blocks it until the security team remediates in the Defender portal.

Prerequisites listed on Microsoft Learn: Microsoft Intune Plan 1, a Defender for Endpoint subscription, and the **Endpoint Security Manager** role as the least-privileged built-in Intune role for the setup. The Conditional Access part needs a separate Entra role such as Conditional Access Administrator. For overlaps between both consoles, see [Defender and Intune misconfigurations to check](https://www.m365.fm/community/u/mirko-p/blog/defender-and-intune-common-misconfigurations-to-check/).

## Where does Purview fit next to Intune?

Purview protects the content, not the device. Microsoft's Zero Trust guidance describes the chain this way: enroll devices with Intune, use Intune to onboard them to Defender for Endpoint, and devices onboarded to Defender for Endpoint are also onboarded for Microsoft Purview features, including Endpoint DLP.

That's why Microsoft calls Intune the preferred onboarding method for Defender and, through it, for Purview capabilities. Devices onboarded to Purview by other methods aren't automatically onboarded to Defender for Endpoint.

My recommendation: don't plan Endpoint DLP as a separate rollout. Once Defender onboarding runs through Intune, the devices are already in scope, and the real work is in labeling and DLP rules.

## What covers personal devices that aren't enrolled?

Intune app protection policies cover them. Microsoft Learn states that app protection policies "don't require MDM enrollment" and can require a PIN, block copy-paste to personal apps, prevent backups to personal cloud services, encrypt data at rest and selectively wipe organization data.

On iOS/iPadOS and Android, app protection can also use Defender risk. Under **Conditional launch**, the setting **Max allowed device threat level** blocks access or wipes data when a device exceeds the threshold, whether it's enrolled or not. For partners and personal laptops, [limiting access instead of requiring compliance](https://www.m365.fm/community/u/mirko-p/blog/let-vendors-and-byod-in-without-requiring-device-compliance/) is often the cleaner design.

## In which order should you connect the four?

Build from the device outward and enforce last. My order:

1. Intune: enroll a pilot group and assign compliance policies.
2. Entra ID: create the Conditional Access policy in Report-only mode and read the sign-in results.
3. Defender: connect the services, onboard through Intune, add the machine risk score.
4. Purview: add Endpoint DLP once onboarding is stable.
5. Switch Conditional Access from Report-only to On.

Enforcing before compliance policies are assigned locks out the people who were never evaluated. When devices do turn up noncompliant, [this checklist of causes and fixes](https://www.m365.fm/community/u/mirko-p/blog/intune-non-compliant-device-causes-and-fixes/) helps.

## Sources

- [Manage devices with Intune overview (Zero Trust)](https://learn.microsoft.com/security/zero-trust/manage-devices-with-intune-overview)
- [Device-based Conditional Access policies with Intune](https://learn.microsoft.com/en-us/intune/device-security/conditional-access-integration/device-based-policies)
- [Device compliance overview in Intune](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview)
- [Microsoft Defender for Endpoint with Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/microsoft-defender-with-intune)
- [Configure Microsoft Defender for Endpoint with Intune and onboard devices](https://learn.microsoft.com/en-us/intune/device-security/microsoft-defender/configure-integration)
- [Microsoft Intune core concepts](https://learn.microsoft.com/intune/fundamentals/manage-apps)
