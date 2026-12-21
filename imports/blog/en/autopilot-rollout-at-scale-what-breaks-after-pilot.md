---
title: "Autopilot Rollout at Scale: What Breaks After the Pilot"
summary: "Autopilot rollout at scale breaks on profile timing, network rules, hybrid join and ESP app limits. Check these documented limits before each device wave."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [windows-autopilot, intune, enrollment-status-page, hybrid-entra-join, entra-id]
video: VEav3kr_Yfk
video_title: "Intune and Autopilot at Scale   What Breaks in Real Rollouts"
video_date: 2026-11-24
keypoints:
  - "A pilot of 50 devices tests one happy path. At a 1% failure rate, a 10,000-device rollout still produces about 100 broken first days."
  - "Microsoft says profile assignment time varies. Ship a device only after its Profile Status shows Assigned and Date assigned is filled in."
  - "The Enrollment Status Page has a default timeout of 60 minutes and can block on up to 100 selected apps."
  - "Microsoft says not to mix LOB (MSI) and Win32 apps with Autopilot, because both use TrustedInstaller and the ESP can fail."
  - "Self-deploying and pre-provisioning need TPM 2.0 with device attestation, and self-deploying supports only Microsoft Entra join."
  - "Microsoft does not recommend hybrid join for new devices, including through Autopilot."
faq:
  - q: "How many devices should be in an Autopilot pilot?"
    a: "There is no Microsoft number. My rule of thumb: size the pilot by variety, not by count. Include every hardware model, every site type and at least one home and one guest network, then add waves of a few hundred devices before the full fleet."
  - q: "Why do some devices in the same batch get the Autopilot experience and others don't?"
    a: "Usually the device booted before its group membership and profile assignment finished. Microsoft says assignment time varies, so check that Profile Status shows Assigned and Date assigned is populated before the device leaves the building."
  - q: "Should I increase the ESP timeout for large app sets?"
    a: "Only after you know what the page waits on. The ESP blocks on whatever is assigned and marked as required, so trim the blocking list to the apps a user needs on day one and let the rest install after the desktop appears. Then set the timeout to what that shorter list really needs."
  - q: "Can Autopilot work over a VPN for hybrid join?"
    a: "Yes, with a caveat. Microsoft says to set Skip AD connectivity check to Yes in the deployment profile when you use VPNs, while Always On VPN shouldn't need that option. The VPN client still has to be on the device before the user signs in."
  - q: "Does SSL inspection break Autopilot?"
    a: "It can. Microsoft states that SSL traffic inspection isn't supported for the Intune management endpoints and several related services. Exclude the published endpoints from inspection and test first boot behind the real proxy."
---

An Autopilot rollout at scale breaks for reasons the pilot never tested: devices that boot before their profile is assigned, networks that inspect or block required endpoints, hybrid join dependencies, and app sets that outgrow the Enrollment Status Page (ESP) timeout. Treat Autopilot as a sequence with owners and timing, and check each link before every device wave.

## Why does an Autopilot rollout fail after a successful pilot?

A pilot proves the happy path, not the spread of failures. Fifty volunteer devices on the office network rarely hit the edge cases a full fleet hits daily.

At a 1% failure rate, a pilot of 50 expects half a failure, so you probably see none. At 10,000 devices the same rate means about 100 users without a working laptop. Scale adds hardware models, firmware versions, hotel Wi-Fi, proxies and users who restart a frozen screen.

My rule of thumb: build the pilot for variety. Every model, every site type, a home connection and a guest network belong in it. Then check each link of the chain before every wave:

| Link in the chain | What breaks at scale | Check before the wave |
|---|---|---|
| Registration and group tag | Typo or old tag, device matches no group | Dynamic group shows the device |
| Profile assignment | Device boots before assignment finishes | Profile Status = Assigned, Date assigned filled |
| Network | Proxy, SSL inspection, captive portal, blocked endpoints | First boot tested behind the real proxy and on guest Wi-Fi |
| Join type | Hybrid join adds connector, OU and domain controller dependencies | Connector version and OU permissions verified |
| ESP and apps | Blocking list grows, timeout expires | Blocking apps reviewed, LOB and Win32 not mixed |

## Which Autopilot deployment mode fits which devices at scale?

No single mode fits a whole fleet. Map modes to device populations.

- **User-driven:** the device is associated with the enrolling user and needs user credentials. It fits office staff with a stable network.
- **Self-deploying:** no user is associated and no credentials are needed. Microsoft positions it for kiosks, signage and shared devices. It requires TPM 2.0 with device attestation and supports only Microsoft Entra join. Only device-targeted compliance policies apply, and Intune doesn't set a primary user.
- **Pre-provisioning:** a technician flow runs first, then a user flow. The technician presses the Windows key five times on the first OOBE screen and selects **Windows Autopilot provisioning**. It applies device-targeted policies and apps in advance, needs TPM 2.0 and doesn't support virtual machines. It suits field workers.
- **Existing devices:** a migration path for machines already in use, not a path for new hardware.

## How long does Autopilot profile assignment take?

Microsoft doesn't give a fixed time. The profiles documentation says Intune checks for new devices periodically and assignment time varies by scenario.

The profile reaches a device through a group, usually a dynamic group built on the group tag. In Microsoft Entra ID, the tag is stored as `OrderID`, so a rule looks like `(device.devicePhysicalIds -any (_ -eq "[OrderID]:Sales"))`. A wrong letter in the tag means the device lands in no group. The device then runs the standard Windows setup without Autopilot, and no error explains why.

This creates a race: a device that boots before assignment finishes misses the profile, and an hour later nobody can reproduce it. Microsoft's fix is a check, not a wait time. In **Devices > Windows > Enrollment > Windows Autopilot > Devices**, the Profile Status must change to **Assigned** and the device properties must show **Date assigned**.

Also check the naming template. Microsoft limits names to 15 characters, so a company prefix plus `%SERIAL%` can exceed that limit on models with long serial numbers.

## What network requirements cause Autopilot failures at scale?

Many stalls that look like Intune problems are network problems. A device in setup usually has no VPN connection yet, so it needs direct, uninspected access to the published endpoints.

The Intune endpoints page states that SSL traffic inspection isn't supported for `*.manage.microsoft.com`, `*.dm.microsoft.com` and the Device Health Attestation endpoints. It also says Intune needs unauthenticated proxy access to `manage.microsoft.com` and `graph.microsoft.com` for some tasks. The Autopilot dependencies include Windows Update and Delivery Optimization hosts on TCP 80 and 443, `time.windows.com` on UDP 123, and third-party deployment hosts such as `ekop.intel.com` and `ftpm.amd.com`.

Compare your firewall rules line by line with the published list, then test first boot from a guest network and from a home connection.

## Is hybrid join worth it in an Autopilot rollout?

Usually not for new devices. Microsoft recommends Microsoft Entra join and does not recommend deploying new devices as hybrid joined, including through Autopilot.

The Intune Connector for Active Directory needs at least version 6.2501.2000.5 and serves only its own domain. Its managed service account needs **Create Computer objects** on the target OU. With default permissions, Active Directory lets one account join only 10 computers, so joins work at first and then stop. Off-network devices need a VPN plus **Skip AD connectivity check**, and the OU must be in your Microsoft Entra Connect sync scope. For the symptoms, see [Autopilot hybrid join ESP failures](https://www.m365.fm/community/u/mirko-p/blog/autopilot-hybrid-join-esp-failures-and-entra-connect-sync-delays/).

My recommendation: keep hybrid only where a named app or service still needs a domain-joined device, and move every other population to [Microsoft Entra join](https://www.m365.fm/entity/entra-id/) first.

## How do you keep the Enrollment Status Page from timing out?

Keep the blocking list short. The ESP is a gate, not a progress bar: it waits on whatever is assigned and marked as required, not on what you meant to assign.

Facts from the ESP documentation:

- The default timeout is **60 minutes**.
- With **Selected**, you can choose up to **100 apps** that must install before the user can leave the ESP.
- Device setup tracks device-context apps, SCEP certificates and device-targeted Wi-Fi and VPN profiles. Account setup tracks apps and policies targeted at the user.
- Don't mix LOB (MSI) and Win32 apps with Autopilot. Both use TrustedInstaller, which can't run two installs at once, so the ESP fails.

Assignment order is not install order. For real ordering, use Win32 dependencies. A Win32 app can have at most 100 dependencies, counting nested ones and the app itself, and only Win32 apps can be dependencies. Detection rules must match what the installer writes, or the app loops or reports false success. If one app holds the gate, start with [Autopilot stuck at device setup on Apps](https://www.m365.fm/community/u/mirko-p/blog/autopilot-esp-stuck-at-device-setup-apps-timeout/).

## What should you track in each Autopilot rollout wave?

Measure time to a productive desktop, not only the enrollment success rate. A fleet can report a high success rate while the median user still waits hours.

Track failures per day across waves with your own changes marked on the timeline, such as a new app, a changed profile or a new hardware model. Collect logs from the stuck device before anyone restarts it. The basic setup steps are in [Windows Autopilot with Intune](https://www.m365.fm/community/u/mirko-p/blog/windows-autopilot-with-intune-setup-and-deployment-options/).

## Sources

- https://learn.microsoft.com/en-us/autopilot/profiles
- https://learn.microsoft.com/autopilot/enrollment-autopilot
- https://learn.microsoft.com/en-us/autopilot/self-deploying
- https://learn.microsoft.com/en-us/autopilot/pre-provision
- https://learn.microsoft.com/en-us/autopilot/windows-autopilot-hybrid
- https://learn.microsoft.com/en-us/intune/intune-service/enrollment/windows-enrollment-status
- https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/intune-endpoints
- https://learn.microsoft.com/en-us/intune/intune-service/apps/apps-win32-add
