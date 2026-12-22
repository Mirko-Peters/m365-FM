---
title: "WSUS Deprecation: What Still Works and What Replaces It"
summary: "WSUS deprecation means no new features since September 2024 and no WSUS role in Windows Server 2028. It works on 2025 and earlier; here is what replaces it."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [windows-server-update-services, windows-update-for-business, windows-autopatch, azure-update-manager, configuration-manager, intune]
video: H_qI5ish9Ak
video_title: "WSUS is Dead: Modern Windows Update Management Explained"
video_date: 2026-11-23
keypoints:
  - "Microsoft announced the deprecation of Windows Server Update Services (WSUS) on September 20, 2024. Deprecated means no new features, not switched off."
  - "Microsoft Learn lists the WSUS server role as removed in Windows Server 2028, which is still in preview, so the removal plans can change before release."
  - "WSUS remains available and supported in earlier Windows Server releases, including Windows Server 2025, for each release's support lifecycle."
  - "WSUS on Windows Server 2025 and earlier can still manage updates for supported Windows clients and servers, including Windows Server 2028."
  - "The cloud replacements are Windows Update client policies with Intune or Windows Autopatch for Windows clients, and Azure Update Manager for servers."
  - "Configuration Manager still requires a supported WSUS installation on every software update point, so ConfigMgr update designs depend on WSUS."
  - "My rule of thumb: move internet-connected clients off WSUS first, and keep WSUS only where devices are disconnected or ConfigMgr still depends on it."
faq:
  - q: "Can I still install WSUS on Windows Server 2025?"
    a: "Yes. Microsoft states that WSUS remains available and supported in Windows Server 2025 and earlier releases for the duration of each release's support lifecycle. Only Windows Server 2028, still in preview, is listed as removing the WSUS server role."
  - q: "Will WSUS keep receiving Windows updates to distribute?"
    a: "Yes. Microsoft Learn states that WSUS continues to be supported for production deployments and receives security and quality updates per the product lifecycle. WSUS on Windows Server 2025 and earlier can also manage updates for supported Windows client and Windows Server releases, which includes Windows Server 2028."
  - q: "Does the WSUS deprecation affect Configuration Manager?"
    a: "Not directly, according to Microsoft's September 2024 announcement. However, Configuration Manager software updates still run through a software update point that requires a supported version of WSUS, so long-term ConfigMgr update designs should plan for the Windows Server 2028 change."
  - q: "What replaces WSUS for disconnected or air-gapped networks?"
    a: "Microsoft has not named a final replacement yet. Learn says Microsoft recognizes the need to manage updates in disconnected and highly controlled environments and will share more as the work progresses. Until then, WSUS on Windows Server 2025 or earlier remains the supported option for those networks."
  - q: "Do I need Windows Autopatch to replace WSUS?"
    a: "No. Windows Update client policies (formerly Windows Update for Business) are free on Pro, Education and Enterprise editions and can be managed with Intune update rings. Autopatch adds a managed service on top that automates update rollout, but it is not required to leave WSUS."
---

WSUS deprecation means Microsoft stopped developing new features for Windows Server Update Services in September 2024, but WSUS still works. It remains supported on Windows Server 2025 and earlier for each release's lifecycle. Microsoft Learn lists the WSUS role as removed in Windows Server 2028. The replacements are Intune with Windows Update client policies or Windows Autopatch for clients, and Azure Update Manager for servers.

So nobody needs to rip out WSUS this month. What does change is where new investment goes, and that should shape every update design you build from now on.

## Is WSUS deprecated?

Yes. Windows Server Update Services (WSUS) is the Windows Server role that lets IT admins approve and deploy Microsoft updates from a server inside their own network. Microsoft announced its deprecation on September 20, 2024, on the Windows IT Pro Blog. Its own summary: WSUS remains operational, but Microsoft is no longer investing in new features.

In Microsoft's lifecycle language, deprecated means a feature is no longer in active development. Microsoft Learn spells out what that means for WSUS:

- WSUS no longer gets new features.
- It continues to be supported for production deployments.
- It receives security and quality updates per the product lifecycle.
- The WSUS role remains available and supported in Windows Server 2025 and earlier, for each release's support lifecycle.

According to the original announcement, existing WSUS functionality and content already published through WSUS stay supported, and existing Configuration Manager features and support aren't affected. Microsoft Learn doesn't repeat those two points, so treat them as statements from the 2024 announcement.

## WSUS deprecation timeline: when does WSUS actually go away?

WSUS goes away only with Windows Server 2028, which is still in preview. Microsoft Learn's list of features removed in Windows Server 2028 states that it "removes the WSUS server role" and that this applies only to Windows Server 2028.

| Date or release | WSUS status | What it means for you |
|---|---|---|
| September 20, 2024 | Deprecation announced | No new features; WSUS stays supported for production use |
| Windows Server 2025 | Role available and supported | Valid WSUS host for the release's full support lifecycle |
| Windows Server 2022 and earlier | Supported per lifecycle | Keep running, but plan the OS lifecycle separately |
| Windows Server 2028 (preview) | Role listed as removed | You can't install WSUS on this release; plans can still change |

Two details from Learn matter for planning. First, WSUS on earlier releases can still manage updates for supported Windows releases, including Windows Server 2028 itself. Second, Microsoft says the removal plans for preview releases can change before release, so treat the 2028 date as a planning signal rather than a hard cutoff.

## What replaces WSUS?

WSUS is replaced by cloud update management, and the right tool depends on whether you patch clients or servers. For Windows clients, that means Windows Update client policies managed with Microsoft Intune, or Windows Autopatch. For servers, it means Azure Update Manager.

| Scenario | Replacement | How it works |
|---|---|---|
| Windows 10/11 clients, internet-connected | [Windows Update client policies](https://www.m365.fm/community/u/mirko-p/blog/what-is-windows-update-for-business/) in Intune | Devices download from Windows Update; you set deferrals, deadlines and pauses per ring |
| Windows clients, hands-off rollout | [Windows Autopatch](https://www.m365.fm/community/u/mirko-p/blog/what-is-windows-autopatch/) | Managed service in the Intune admin center that automates rings and rollout |
| Windows Server (Azure, on-premises, other clouds) | [Azure Update Manager](https://www.m365.fm/community/u/mirko-p/blog/azure-update-manager-what-it-is-how-patching-works/) | Assess and schedule patches; on-premises servers connect through Azure Arc |
| Configuration Manager estates | Keep WSUS under the software update point for now | ConfigMgr still requires WSUS; co-management can move client update workloads to Intune |
| Disconnected or highly controlled networks | WSUS on Windows Server 2025 or earlier | Microsoft says it is working on these scenarios and will share more |

The main architectural difference: WSUS stores and approves updates on a server inside your network, while Windows Update client policies and Autopatch let each device download directly from Microsoft's cloud and follow rules you define centrally. A laptop that never connects to the VPN still gets patched, because it no longer needs to reach your server.

Note that Azure Update Manager relies on the Windows Update client on each machine to fetch updates. It honors each machine's settings, and that source can still be WSUS. That makes it a useful bridge for servers during a migration.

## Does WSUS deprecation affect Configuration Manager?

Not today, according to Microsoft's 2024 announcement, which said the deprecation doesn't change existing Configuration Manager features or support. But Learn's software update planning guide states that you must install a supported version of WSUS on every site system server you configure as a software update point.

That dependency is the real long-term risk. A ConfigMgr design that relies on WSUS will need a supported, earlier Windows Server release to host the software update point once 2028 arrives. For the bigger picture, see [SCCM vs Intune](https://www.m365.fm/community/u/mirko-p/blog/sccm-vs-intune-differences-which-to-use/).

## How do you migrate from WSUS to Intune and Azure Update Manager?

Migrate in device groups, not all at once, and start with the devices WSUS serves worst. My recommended order:

1. **Inventory what WSUS actually does.** List which device groups, products and classifications it serves, and which servers sit in isolated networks.
2. **Move internet-connected Windows clients first.** Create Intune update rings for a pilot group, then remove the Group Policy that points those devices at your WSUS server. Leftover GPOs are a common reason a device still scans WSUS after migration.
3. **Decide between update rings and Autopatch.** Rings give you full control of deferrals and deadlines; Autopatch runs the rollout for you if your licenses include it.
4. **Move servers to Azure Update Manager.** Connect on-premises servers with Azure Arc, then replace WSUS approvals with maintenance configurations and schedules.
5. **Keep a minimal WSUS where it's still required.** That means ConfigMgr software update points and disconnected networks, hosted on Windows Server 2025 or earlier.

My rule of thumb: if a device can reach the internet, WSUS adds a dependency without adding control. Keep WSUS for the networks that genuinely can't reach Microsoft, and document why each remaining server exists.

## Should you stop using WSUS now?

No, but you should stop expanding it. WSUS on Windows Server 2025 is a supported choice for years, and an unplanned migration creates more risk than a deprecated but working server.

My recommendation: freeze new WSUS designs, migrate internet-connected clients to Intune in your next planning cycle, bring servers into Azure Update Manager, and revisit the disconnected scenarios once Microsoft publishes its promised guidance. That leaves you with a small, deliberate WSUS footprint instead of one you discover when Windows Server 2028 ships.

## Sources

- [Windows Server Update Services (WSUS) deprecation (Windows IT Pro Blog)](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-server-update-services-wsus-deprecation/4250436)
- [Windows Server Update Services (WSUS) overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus)
- [Features removed or no longer developed in Windows Server (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/get-started/deprecated-features)
- [Plan for software updates in Configuration Manager (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/configmgr/sum/plan-design/plan-for-software-updates)
- [Windows Update client policies overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/update/windows-update-client-policies)
- [What is Windows Autopatch? (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview)
- [Azure Update Manager overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/update-manager/overview)
- [Azure Update Manager FAQ (Microsoft Learn)](https://learn.microsoft.com/azure/update-manager/update-manager-faq)
