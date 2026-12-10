---
title: "What Is Azure Virtual Desktop? How AVD Works for Beginners"
summary: "What is Azure Virtual Desktop? A Microsoft-managed service that streams Windows desktops and apps from Azure VMs to any device. Components, licenses, limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-virtual-desktop, avd-host-pool, avd-application-group, avd-workspace, fslogix, windows-app]
video: QMX-mSDUlJM
video_title: "What is Azure Virtual Desktop? AVD Explained for Beginners"
video_date: 2026-10-21
keypoints:
  - "Azure Virtual Desktop is a desktop and app virtualization service that runs on Azure and delivers Windows desktops or single apps to any device."
  - "Microsoft runs the gateway, broker and other infrastructure roles. You manage the session host image and the virtual machines in your subscription."
  - "A host pool groups the session host VMs. Pooled host pools share hosts between users, personal host pools give each user a dedicated host."
  - "Application groups decide what users get (full desktop or RemoteApp), and an application group is only visible to users once it is associated with a workspace."
  - "Microsoft Entra ID always authenticates AVD users. Users connect with Windows App or the Remote Desktop client from Windows, macOS, iOS, Android or a browser."
  - "Microsoft 365 E3, E5, A3, A5, F3 and Business Premium include the right to use Windows Enterprise on Azure Virtual Desktop; you still pay for the Azure compute and storage."
  - "Microsoft recommends FSLogix profile containers for AVD so a user's profile follows them to whichever session host they land on."
faq:
  - q: "Is Azure Virtual Desktop the same as a VPN?"
    a: "No. A VPN extends your network to the user's device, and data still lands on that device. With Azure Virtual Desktop the apps and data stay on session hosts in Azure, and the device only receives the screen. Session hosts use a reverse connection to the service, so no inbound ports have to be opened."
  - q: "Do I need Active Directory for Azure Virtual Desktop?"
    a: "Not necessarily. Session hosts can be joined directly to Microsoft Entra ID, to AD DS or to Microsoft Entra Domain Services. FSLogix profiles with Entra-joined hosts need Azure Files or Azure NetApp Files, and the Microsoft Learn prerequisites still ask for hybrid user identities. The guide for Entra-joined session hosts also lists cloud-only identities through Microsoft Entra Kerberos. Check the current profile container guide and plan the identity model before the first host pool."
  - q: "Can I still use Azure Virtual Desktop (classic)?"
    a: "No. Microsoft retired Azure Virtual Desktop (classic) on September 30, 2026 and blocks connections to classic resources. Current deployments use Azure Resource Manager-based host pools, application groups and workspaces."
  - q: "Which Windows versions can run on AVD session hosts?"
    a: "Microsoft supports 64-bit Windows 11 and Windows 10 Enterprise, their multi-session editions, and Windows Server 2016 to 2025. The multi-session editions of Windows 11 and Windows 10 Enterprise are exclusive to Azure Virtual Desktop. LTSC, N editions and 32-bit systems are not supported."
  - q: "How many users can share one session host?"
    a: "There is no fixed number. You set a maximum session limit per host pool, and the right value depends on the VM size and the workload. Test with real users and watch CPU and memory in Azure Virtual Desktop Insights before you raise it."
---

Azure Virtual Desktop (AVD) is Microsoft's desktop and app virtualization service on Azure: Windows desktops and applications run on virtual machines in Azure and are streamed to any device. Microsoft operates the gateway, broker and load balancing. You manage the Windows image, the session host VMs and who gets access.

Think of it like video streaming: the work happens in Azure, and your device only shows the picture. Below, you'll find what an admin needs to judge AVD: the four building blocks, how sign-in works, which licenses cover it and the limits Microsoft Learn documents.

## What is Azure Virtual Desktop in simple terms?

Azure Virtual Desktop is a managed remote desktop service where the computing happens in Azure and the user's device only shows the screen. Files, apps and processing stay on session hosts in your Azure subscription.

Microsoft describes AVD on Microsoft Learn as "a desktop and app virtualization service that runs on Azure." Unlike a traditional Remote Desktop Services deployment, you don't build or patch the gateway and broker roles yourself. Session hosts use a reverse connection to the service, so you don't open inbound ports on them. AVD can deliver a full desktop or single apps through RemoteApp, and it supports Windows 11 and Windows 10 Enterprise multi-session, which lets several users work on one VM at the same time. That multi-session edition is exclusive to Azure Virtual Desktop.

## How does Azure Virtual Desktop work? The four building blocks

AVD works through four objects you create in Azure: host pools, session hosts, application groups and workspaces. Users only see the result in Windows App.

| Building block | What it is | Key rule from Microsoft Learn |
|---|---|---|
| Host pool | A collection of Azure VMs registered to AVD as session hosts | Personal (one user per host) or pooled (many users per host) |
| Session host | One VM that runs the user sessions | All hosts in a pool should come from the same image |
| Application group | Defines what users get: Desktop or RemoteApp | RemoteApp groups are available for pooled host pools only |
| Workspace | Logical grouping of application groups shown in the client | An application group must be associated with a workspace, and only one |

### Pooled or personal host pool?

A pooled host pool load-balances user sessions to any session host, so several users share one VM. A personal host pool assigns each session host to one user. Pooled pools are cheaper per user. Personal pools fit power users, apps that can't run multi-session, or strict data separation. The trade-offs are in [Pooled or personal host pools: a decision guide](https://www.m365.fm/community/u/mirko-p/blog/pooled-or-personal-host-pools-a-decision-guide/).

### Breadth-first or depth-first load balancing?

In pooled host pools, you choose the load balancing algorithm. Breadth-first sends each new session to one of the hosts with the fewest sessions, so the load spreads across the pool. Depth-first fills one host up to its maximum session limit before using the next, which lets autoscale keep the remaining hosts powered off. Load balancing doesn't apply to personal host pools because each user maps 1:1 to a host.

My rule of thumb: breadth-first for the best user experience during business hours, depth-first when cost matters most and you combine it with an autoscale scaling plan.

## How do users sign in to Azure Virtual Desktop?

Users open Windows App, sign in with their Microsoft Entra ID account, and see the desktops and apps from the workspaces assigned to them. Microsoft Entra ID always authenticates AVD users, and personal Microsoft accounts aren't supported.

The session hosts themselves can be Microsoft Entra joined or joined to AD DS or Microsoft Entra Domain Services. One detail catches beginners: for Entra-joined session hosts in host pools without a session host configuration, users also need the **Virtual Machine User Login** role so they can sign in to the VMs. Host pools that use a session host configuration don't need this extra role assignment. Microsoft recommends assigning that role to the same group you used for the application group, at resource group level.

Because sign-in runs through Microsoft Entra ID, your existing MFA and Conditional Access policies apply to AVD. Single sign-on with Microsoft Entra authentication removes the second prompt when the session starts.

Supported clients are Windows App and the Remote Desktop client on Windows, macOS, iOS/iPadOS, Android/ChromeOS and the web browser. The old Remote Desktop Connection (MSTSC) client isn't supported.

My recommendation: never assign individual users. Create one Entra group per application group and manage access only through group membership.

## Why does Azure Virtual Desktop need FSLogix?

In a pooled host pool, a user can land on a different session host at every sign-in. Without a roaming profile, each session would start with an empty profile.

FSLogix profile containers store the full user profile in one VHD or VHDX file and attach it at sign-in, so the profile appears like a local one. Microsoft recommends FSLogix profile containers for AVD and notes two practical effects: they resolve performance problems that used to block Outlook cached Exchange mode, and without them OneDrive isn't supported in non-persistent VDI. Microsoft recommends Azure Files or Azure NetApp Files as storage, and the storage account must be in the same region as the session hosts. Details are in [FSLogix profile containers explained](https://www.m365.fm/community/u/mirko-p/blog/fslogix-profile-containers-explained-roaming-profiles-for-pooled-desktops/).

## Which licenses do you need for Azure Virtual Desktop?

For internal business use, many organizations already own the user license. Microsoft lists Microsoft 365 E3, E5, A3, A5, F3, Business Premium and Student Use Benefit, Windows Enterprise E3/E5, Windows Education A3/A5 and Windows VDA per user as eligible for Windows 10/11 Enterprise and multi-session on AVD. No separate license has to be installed.

What the license doesn't cover: the Azure VMs, disks, storage and networking, which are billed through your Azure subscription. Windows Server session hosts need RDS CALs with Software Assurance or RDS User Subscription Licenses. The full rules are in [Azure Virtual Desktop licensing explained](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-licensing-explained/).

## When is Azure Virtual Desktop the right choice?

AVD fits when you want shared multi-session desktops, RemoteApp for a few line-of-business apps, full control over images and VM sizes, or scaling with schedules. It asks for more Azure skills than a ready-made Cloud PC. If each user needs one dedicated PC with a fixed monthly license and little infrastructure work, compare it with Windows 365 in [AVD or Windows 365: how to choose](https://www.m365.fm/community/u/mirko-p/blog/avd-or-windows-365-how-to-choose-between-them/).

Two limits to check before you commit: Microsoft recommends a round-trip latency below 150 ms from the user's network to the Azure region of the host pool, and the older Azure Virtual Desktop (classic) was retired on September 30, 2026, so guides that mention classic tenants are out of date.

My recommendation for a first test: one pooled host pool with Windows 11 Enterprise multi-session, FSLogix from day one, a single desktop application group assigned to a pilot group, and a scaling plan. Run it with real users for two weeks before you size anything.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-desktop/overview
- https://learn.microsoft.com/en-us/azure/virtual-desktop/terminology
- https://learn.microsoft.com/en-us/azure/virtual-desktop/prerequisites
- https://learn.microsoft.com/en-us/azure/virtual-desktop/host-pool-load-balancing
- https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-ad-joined-session-hosts
- https://learn.microsoft.com/en-us/azure/virtual-desktop/fslogix-profile-containers
