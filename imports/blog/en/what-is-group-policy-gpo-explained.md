---
title: "What Is Group Policy? How GPOs Apply, Win and Refresh"
summary: "Group Policy is the Windows feature that manages computer and user settings centrally in Active Directory. How GPOs are stored, which one wins, when they apply."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [group-policy, active-directory, domain-controller, intune, group-policy-preferences-passwords]
video: FGMt8UJuijY
video_title: "What is Group Policy? GPO Explained for Beginners"
video_date: 2026-12-06
keypoints:
  - "Group Policy is a Windows feature for centralized management and configuration of operating systems, applications and user settings."
  - "A GPO has two parts: the Group Policy container in the Active Directory domain partition and the Group Policy template in SYSVOL on each domain controller."
  - "GPOs apply in the order local, site, domain, OU, and the container closest to the user or computer overrides settings from higher levels."
  - "Within one container, the GPO link with the lowest link order number has precedence by default."
  - "Enforced is a link property and takes precedence over Block Inheritance, which is a container property."
  - "Clients refresh Group Policy in the background every 90 minutes plus a random offset of up to 30 minutes. Domain controllers check every five minutes."
  - "Security settings delivered by Group Policy are reapplied every 16 hours by default, even if no GPO has changed."
faq:
  - q: "What is the difference between Group Policy and a GPO?"
    a: "Group Policy is the Windows feature that delivers settings centrally. A Group Policy Object (GPO) is one collection of settings, permissions and scope inside that system. You create many GPOs and link them to sites, domains or OUs, and Group Policy decides which ones apply to each user and computer."
  - q: "Can I use Group Policy without a domain?"
    a: "Only the local GPO, which you edit with the Local Group Policy Editor (gpedit.msc) on a single machine. Domain-based GPOs need Active Directory, because their settings live in the domain partition and in SYSVOL on the domain controllers. Microsoft Entra joined devices don't support Group Policy and are managed through MDM, such as Intune."
  - q: "How do I force a Group Policy update right now?"
    a: "Run gpupdate.exe on the computer. Microsoft Learn also lists the Invoke-GPUpdate PowerShell cmdlet for local or remote computers, and the Group Policy Update option when you right-click an OU in the Group Policy Management Console. Software installation and folder redirection still only apply at startup or sign-in."
  - q: "Is it safe to store passwords in Group Policy preferences?"
    a: "No. The MS14-025 update from May 13, 2014 removed the ability to save passwords in Group Policy preferences because stored passwords could be retrieved and decrypted. Older preferences that already contain a password are not cleaned up automatically. Microsoft recommends finding them in SYSVOL and deleting or disabling them."
  - q: "Does Group Policy work in Microsoft Entra Domain Services?"
    a: "Yes. A managed domain has built-in GPOs for the AADDC Users and AADDC Computers containers, and members of the AAD DC Administrators group can create custom GPOs and OUs. GPOs from your on-premises Active Directory are not synchronized into the managed domain."
---

Group Policy is a Windows feature for centralized management and configuration of operating systems, applications and user settings. An admin defines a setting once in a Group Policy Object (GPO), links it to a site, domain or organizational unit in Active Directory, and every computer and user in that scope picks it up at startup, at sign-in and on a regular background refresh.

## What is Group Policy used for?

Group Policy keeps thousands of Windows computers and their users configured the same way without touching each machine. Typical settings are password rules, desktop restrictions, mapped drives, Windows Update behavior, software installation and scripts.

There are two kinds of settings, and the difference explains a lot of everyday behavior:

- **Policies** are enforced settings. The user can't change them while they apply.
- **Preferences** live in the same GPOs and are managed with the same tools, according to Microsoft. A preference, such as a mapped drive, sets a value but doesn't lock it.

Group Policy is part of [Active Directory](https://www.m365.fm/entity/active-directory/). The [Group Policy entity page](https://www.m365.fm/entity/group-policy/) collects related topics.

## What is a GPO and where is it stored?

A GPO is a virtual collection of policy settings, security permissions and scope of management that you apply to users and computers in Active Directory. Every domain GPO has two parts:

| Part | Where it lives | What it holds |
|---|---|---|
| Group Policy container | Domain partition of Active Directory | The GPO object, its version and links |
| Group Policy template | SYSVOL folder on each domain controller | The files that describe the settings |

Both parts replicate between domain controllers: the container through AD replication, the template through DFSR (or FRS on old domains). That's why every domain controller holds the same GPOs. A change still has to replicate to the domain controller a client uses before the client can pick it up.

Besides domain GPOs, each computer has a local GPO, edited with `gpedit.msc`. You manage domain GPOs in the Group Policy Management Console (GPMC).

## How does Group Policy decide which GPO wins?

The last GPO processed wins, and the container closest to the user or computer is processed last. Microsoft Learn gives the order as:

1. The local GPO
2. GPOs linked to sites
3. GPOs linked to domains
4. GPOs linked to OUs, parent OUs first, then child OUs

Admins remember this as **LSDOU**. Settings from GPOs linked to Active Directory containers override local policy settings. When computer and user settings conflict, computer settings win.

### What happens when several GPOs are linked to the same OU?

The GPO link with the lowest link order number has precedence by default. Link order 1 is applied last, so it wins. When two GPOs at the same level set the same value, the link order decides.

### What do Block Inheritance and Enforced do?

Block Inheritance stops settings from the local, site, domain and higher OU levels from reaching an OU, but it doesn't affect GPOs with an enforced link. Enforced is a property of a GPO link and takes precedence over Block Inheritance, which is a property of the container. If several enforced links compete, the highest enforced link wins.

My rule of thumb: use Enforced for a small set of security baselines and avoid Block Inheritance unless you write down why. A blocked OU silently drops needed higher-level settings.

### How do security filtering and WMI filtering change who gets a GPO?

Security filtering decides which users, computers or groups a GPO applies to. It works on the whole GPO, not on individual settings. A WMI filter decides on which kind of machine it applies, for example a specific Windows version. Each GPO can have one WMI filter. The filter is evaluated on the target computer, and the GPO applies only if it returns true. If it returns false, the whole GPO is skipped.

## When does a Group Policy change take effect?

Group Policy applies at computer startup and user sign-in, then refreshes in the background. By default the client refresh runs every 90 minutes, with a random offset of up to 30 minutes so domain controllers aren't flooded. Domain controllers check for computer policy changes every five minutes.

| Event | Default behavior |
|---|---|
| Computer startup | Computer settings apply |
| User sign-in | User settings apply |
| Background refresh (clients) | Every 90 minutes plus up to 30 minutes random offset |
| Background refresh (domain controllers) | Every 5 minutes |
| Security settings | Reapplied every 16 hours, even if no GPO changed |
| Software installation | Only at startup and sign-in |
| Folder redirection | Only at sign-in |

During a refresh, a client-side extension by default reapplies settings only if one of its GPOs or its list of GPOs changed. This saves performance, but it has a side effect: a local administrator can change a setting, and it stays changed until the GPO changes or the 16-hour security cycle runs (for security settings).

In asynchronous mode, Windows can finish starting before computer policy is fully applied, and background refreshes always run asynchronously. All policy processing must finish within 60 minutes, and this time-out can't be changed.

To skip the wait, run `gpupdate.exe` locally, use `Invoke-GPUpdate` for remote computers, or right-click an OU in GPMC and select **Group Policy Update**.

## What are the limits of Group Policy?

Group Policy needs Active Directory. A computer must reach a domain controller to receive new or changed policy, so a laptop that stays off the network misses every change until it reconnects. Microsoft Learn states that Group Policy isn't supported on Microsoft Entra joined devices, because they aren't connected to on-premises Active Directory, and that these devices are managed only through MDM such as [Intune](https://www.m365.fm/entity/intune/). Macs and phones aren't Windows domain members either, so Group Policy doesn't reach them.

Group Policy also isn't a place for secrets. The MS14-025 update, released May 13, 2014, removed the ability to save passwords in Group Policy preferences for drive maps, local users and groups, scheduled tasks, services and data sources. Existing preferences with stored passwords are not removed automatically, so check SYSVOL for them.

Group Policy still works in Microsoft Entra Domain Services managed domains, which include built-in GPOs and allow custom ones.

## How do you move from Group Policy to Intune?

Intune's Group Policy analytics imports a GPO exported as an XML report from GPMC and shows, as a percentage, which settings have a matching MDM setting. You find it under **Devices** > **Manage devices** > **Group Policy analytics** in the Intune admin center. Exports must be smaller than 4 MB. Supported settings can then be migrated into a settings catalog policy.

My recommendation: don't migrate GPOs one to one. Use the analytics report to drop settings that are deprecated or no longer needed, and move device groups in phases. For the decision itself, see [Group Policy vs Microsoft Intune](https://www.m365.fm/community/u/mirko-p/blog/group-policy-vs-intune-when-to-move-what-to-check/). For devices that keep both, read [how co-management works on hybrid joined PCs](https://www.m365.fm/community/u/mirko-p/blog/hybrid-joined-pcs-and-intune-how-co-management-works/).

## Sources

- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-overview
- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing
- https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/security-policy-settings/security-policy-settings
- https://support.microsoft.com/en-us/topic/ms14-025-vulnerability-in-group-policy-preferences-could-allow-elevation-of-privilege-may-13-2014-60734e15-af79-26ca-ea53-8cd617073c30
- https://learn.microsoft.com/en-us/intune/intune-service/configuration/group-policy-analytics
- https://learn.microsoft.com/en-us/entra/identity/domain-services/manage-group-policy
- https://learn.microsoft.com/en-us/entra/identity/devices/device-join-plan
