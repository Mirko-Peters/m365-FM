---
title: "Azure Virtual Desktop Architecture: Components, Data and Limits"
summary: "How is the Azure Virtual Desktop architecture built? Microsoft runs the broker and gateway; you run session hosts, host pools, app groups and profile storage. Parts, costs and limits as of December 2026."
status: review
publish: false
author: mirko-p
date: 2026-12-22
render: v2
topics: [azure-virtual-desktop, avd-host-pool, avd-session-host, avd-application-group, avd-workspace, fslogix-profile-container, windows-app, windows-enterprise-multi-session]
video: 1by_3iVXlWw
video_title: "Azure Virtual Desktop Simply Explained"
video_date: 2026-11-24
keypoints:
  - "Microsoft runs the web, broker and gateway services. You run session hosts, the image, apps, network, identities, backup and profile storage."
  - "Users are assigned to application groups. Each application group serves one pool and appears in exactly one workspace; a pool has at most one desktop group and, if pooled, several RemoteApp groups."
  - "Pooled hosts are replaced by redeploying from an image, not upgraded in place, and users land on different hosts, so profiles belong in FSLogix containers on Azure Files or Azure NetApp Files."
  - "Cost has two sources: an eligible user license (for example Microsoft 365 E3, E5, F3 or Business Premium) and Azure consumption, where VMs usually cost the most."
  - "As of December 2026, Microsoft Learn caps a host pool at 10,000 session hosts and any Azure Virtual Desktop object at 200 role assignments; pool type and scope are fixed at creation."
  - "Applying Microsoft's maximum users per vCPU to an illustrative 120-user case gives 4 hosts of 8 vCPUs at Medium load but 8 at Heavy load, before a spare host."
faq:
  - q: "What does Microsoft manage and what do I manage in Azure Virtual Desktop?"
    a: "Microsoft runs the control plane: the web service that returns connection information, the broker service that orchestrates connections and the gateway service that carries the traffic to the session hosts. You run the session hosts with their image, apps and patching, the virtual network, user identities and access control, resiliency, backup and recovery, and the storage for user profiles."
  - q: "What is the difference between a host pool and a session host in Azure Virtual Desktop?"
    a: "A session host is one Azure virtual machine that runs user sessions. A host pool is the collection of session hosts registered to Azure Virtual Desktop, and Microsoft says all hosts in a pool should come from the same image. The pool also carries the settings that shape the experience: pooled or personal, load balancing and the maximum session limit."
  - q: "Where are user files stored in Azure Virtual Desktop?"
    a: "In a personal host pool, the profile can sit on the OS disk of the user's own VM. In a pooled host pool users reach different hosts, so Microsoft recommends FSLogix profile containers. They store the complete profile in a VHDX or VHD file on Azure Files or Azure NetApp Files, in the same region as the session hosts."
  - q: "Do I need a separate license for Azure Virtual Desktop?"
    a: "No, if your users already hold an eligible license. Microsoft's prerequisites page (updated 2026-09-29) lists Microsoft 365 E3, E5, A3, A5, F3, Business Premium and Student Use Benefit, Windows Enterprise E3 and E5, Windows Education A3 and A5, and Windows Virtual Desktop Access (VDA) per user for Windows 11 and 10 Enterprise; you still pay for the Azure resources. Windows Server hosts need Remote Desktop Services client access licenses (RDS CALs) with Software Assurance or RDS User Subscription Licenses. External users are supported only on Windows 11 or 10 Enterprise session hosts, through per-user access pricing."
  - q: "Which client should users use to connect to Azure Virtual Desktop?"
    a: "Windows App, which runs on Windows, macOS, iOS/iPadOS, Android/Chrome OS, in a web browser and on Meta Quest. Microsoft says the Remote Desktop client for Windows (MSI) and the Remote Desktop web client are no longer supported in public cloud environments as of March 27, 2026, and it tells users to migrate to Windows App."
  - q: "What are the service limits of Azure Virtual Desktop?"
    a: "As of December 22, 2026, Microsoft lists 1,300 workspaces per Microsoft Entra tenant, 400 host pools per workspace, 1,000 application groups per tenant, 500 RemoteApps per application group, 200 role assignments per Azure Virtual Desktop object and 10,000 session hosts per host pool. The Azure subscription's regional vCPU quotas apply on top. The source is the Azure subscription and service limits page."
---

The [Azure Virtual Desktop](https://www.m365.fm/entity/azure-virtual-desktop/) (AVD) architecture has two halves. Microsoft runs the control plane (web, broker and gateway services), and you run the session hosts, image, publishing objects and profile storage. Users connect with [Windows App](https://www.m365.fm/entity/windows-app/), Microsoft's client for AVD and Windows 365, over a reverse connection.

## What does Microsoft run in the Azure Virtual Desktop architecture, and what do you run?

Microsoft's overview defines AVD as "a desktop and app virtualization service that runs on Azure." Microsoft provides the core infrastructure as a service: a web service that returns connection information, a broker service that orchestrates connections, and a gateway service that carries Remote Desktop Protocol (RDP) traffic to the session hosts (service architecture page, 2026-09-30).

| Layer | Who runs it | What it contains |
|---|---|---|
| Control plane | Microsoft | Web, broker and gateway services, metadata databases |
| Session hosts | You | Azure VMs, image, apps, patching, resiliency, backup |
| Network and identity | You | Virtual network, user identities, access control |
| User data | You | Profile storage |

Unlike a self-built Remote Desktop Services (RDS) deployment, AVD needs no gateway or broker servers. The companion video is [Azure Virtual Desktop Simply Explained](https://www.youtube.com/watch?v=1by_3iVXlWw). Beginners start with [What Is Azure Virtual Desktop? How AVD Works for Beginners](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-virtual-desktop-how-avd-works/).

## How do host pool, session hosts, application groups and workspace fit together?

A [host pool](https://www.m365.fm/entity/avd-host-pool/) collects the Azure VMs registered as [session hosts](https://www.m365.fm/entity/avd-session-host/), built from one [golden image](https://www.m365.fm/entity/golden-image/), as Microsoft advises. An [application group](https://www.m365.fm/entity/avd-application-group/) publishes a desktop or [RemoteApps](https://www.m365.fm/entity/avd-remoteapp/), and a [workspace](https://www.m365.fm/entity/avd-workspace/) is the list the user sees in the client. The chain, from the user outward (terminology page, 2025-06-20; deploy page, 2026-10-01):

1. Users or Microsoft Entra groups are assigned to one or more [application groups](https://www.m365.fm/community/u/mirko-p/blog/application-groups-in-azure-virtual-desktop-desktop-and-remoteapp-groups-explained/), also across several host pools.
2. Each application group serves one host pool and appears in exactly one [workspace](https://www.m365.fm/community/u/mirko-p/blog/the-azure-virtual-desktop-workspace-how-users-find-their-desktops-and-apps/).
3. A host pool has at most one desktop application group (plus several RemoteApp groups if pooled) and holds one or more session hosts.
4. In pooled host pools, profiles are containers on Azure Files or Azure NetApp Files in the hosts' region (FSLogix profile page, 2025-06-20).

On Entra joined hosts in pools without a session host configuration (explained below), users also need the Virtual Machine User Login role (Entra joined hosts page, 2026-05-15). See [Microsoft Entra joined session hosts](https://www.m365.fm/community/u/mirko-p/blog/microsoft-entra-joined-session-hosts-in-avd-no-domain-controller-needed/).

The [deployment scope](https://www.m365.fm/community/u/mirko-p/blog/regional-host-pools-in-azure-virtual-desktop-where-host-pool-metadata-is-stored/) sets where the service stores a host pool's metadata: Geographical (the default, the pool's geography) or [Regional](https://www.m365.fm/entity/avd-regional-host-pools/) (the pool's own region, generally available since September 2026). The two can't be mixed or changed after creation (service architecture page, 2026-09-30). The regional host pools page (2026-08-29) recommends regional pools and says creating new geographical ones will be deprecated at a future date, yet still carries preview wording.

## Pooled or personal: what does the choice change?

In a [personal host pool](https://www.m365.fm/entity/avd-personal-host-pool/) each session host is assigned to one user. In a [pooled host pool](https://www.m365.fm/entity/avd-pooled-host-pool/) sessions are load balanced across hosts that several users share.

| Feature | Personal | Pooled |
|---|---|---|
| Sessions per host | One | Set by the maximum session limit |
| Updates | Windows Update, Configuration Manager or similar | Redeploy hosts from an updated image (recommended) |

The terminology page (2025-06-20) says that under high concurrent connection load a host can exceed its maximum session limit. The [Windows Enterprise multi-session](https://www.m365.fm/entity/windows-enterprise-multi-session/) editions are supported in pooled host pools only (update-methods page, 2026-10-29).

## Where do user files live when any host can be replaced?

Because pooled users can land on a different host at every sign-in, Microsoft recommends [FSLogix profile containers](https://www.m365.fm/entity/fslogix-profile-container/): the whole profile in one VHDX or VHD file, attached at sign-in. FSLogix comes pre-installed on Windows Enterprise multi-session images, but the admin still has to configure it (multi-session FAQ, 2025-06-21). Containers belong on [Azure Files](https://www.m365.fm/entity/azure-files/) or [Azure NetApp Files](https://www.m365.fm/entity/azure-netapp-files/) in the same region as the session hosts (FSLogix profile page, 2025-06-20; see the [comparison](https://www.m365.fm/community/u/mirko-p/blog/azure-files-or-azure-netapp-files-for-fslogix-cost-and-performance-compared/)).

The terminology page (2025-06-20) says a sign-in can take 30 seconds to 5 minutes depending on the user profile, and a pending session, a placeholder that reserves a spot, covers that time. My rule of thumb: for a slow first sign-in, check profile size and storage latency before the network.

## How do users connect, and what does that mean for network and identity?

Users open [Windows App](https://www.m365.fm/community/u/mirko-p/blog/windows-app-the-single-client-for-azure-virtual-desktop-and-windows-365/), available for Windows, macOS, iOS/iPadOS, Android/Chrome OS, web browsers and Meta Quest (Windows App overview, 2026-07-21). The connect-from-Windows page (2025-05-01) says Microsoft ended support for the Remote Desktop client for Windows (MSI) and the Remote Desktop web client in public cloud on March 27, 2026. The prerequisites page still names the Remote Desktop client too, so plan on Windows App.

[Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) always authenticates users, and Conditional Access and multifactor authentication (MFA) apply there (authentication page, 2026-08-14; see [Conditional Access for AVD](https://www.m365.fm/community/u/mirko-p/blog/conditional-access-for-azure-virtual-desktop-policies-that-work/)). Session hosts can join Entra ID, Active Directory Domain Services or Microsoft Entra Domain Services; the last two need a virtual network that reaches domain controllers and DNS.

Client and session host both connect outward to the gateway service, so the default path needs no inbound ports, and Microsoft recommends against opening inbound port 3389 (prerequisites page, 2026-09-29). Where UDP works, [RDP Shortpath](https://www.m365.fm/entity/rdp-shortpath/) adds a UDP transport and TCP stays the fallback. Microsoft Learn now calls it DS (Direct Stream) Shortpath. Direct Stream is Microsoft's November 2026 name for AVD's cloud streaming technology and appears gradually in clients, portals and docs (what's-new page). On managed networks, DS Shortpath needs an inbound UDP listener on each session host, port 3390 by default (DS Shortpath page, 2026-11-17).

Session hosts and users must reach the URLs in Learn's Required URL list on TCP port 443, and blocking them makes a deployment unsupported (prerequisites page, 2026-09-29). The virtual network must be in the session hosts' region, and round-trip latency from the client network to the pool's region should be below 150 ms (same page; see [networking basics](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-networking-basics-vnets-dns-and-udp/)).

## How do you keep session hosts identical over time?

For pooled hosts Microsoft recommends image-based servicing: update the base image, validate, publish a new Azure Compute Gallery version, deploy new hosts, then drain and remove the old ones. Drain mode stops a host accepting new sessions while existing ones continue until users sign out (drain mode page, 2026-07-06). The update-methods page (2026-10-29) lists in-place OS version upgrades as not supported for any session host type, although the older FAQ (2025-12-04) still allows them for personal hosts, so plan to redeploy.

You choose one of two management approaches at creation. With standard management you create, update and scale hosts yourself. With a [session host configuration](https://www.m365.fm/community/u/mirko-p/blog/session-host-configuration-in-azure-virtual-desktop-explained/) (called automated host pools on the what's-new page), AVD keeps pooled hosts identical and [dynamic autoscaling](https://www.m365.fm/entity/avd-dynamic-autoscaling/) can create and delete them. Microsoft says to use standard management to keep existing tools such as pipelines or custom scripts, because they don't work with a session host configuration, which is pooled-only and can't be added later (management approaches page, 2026-07-02).

Status: the what's-new page calls automated host pools, dynamic autoscaling and ephemeral OS disks (OS disks on local VM storage, for stateless hosts) "now available" since June 2026, without a "generally available" label. A Microsoft Tech Community post titled "Enhanced host pool management for Azure Virtual Desktop is now generally available" (modified 2026-07-08) exists; which of the three features it covers could not be confirmed. The ephemeral disk page (2026-09-30) still mentions preview, so confirm each feature in your tenant first.

## What does Azure Virtual Desktop cost, and what is already paid for?

Microsoft says costs come from Azure resource consumption and licensing. Internal users need an eligible license each. External users "aren't members of your organization, such as customers of a business" (per-user access pricing page, 2025-06-20).

| Session host OS | Internal users need | External users |
|---|---|---|
| Windows 11 or 10 Enterprise, incl. multi-session | Microsoft 365 E3, E5, A3, A5, F3, Business Premium or Student Use Benefit; Windows Enterprise E3 or E5; Windows Education A3 or A5; Windows Virtual Desktop Access (VDA) per user | Per-user access pricing via an enrolled Azure subscription |
| Windows Server 2016 to 2025 | Remote Desktop Services client access license (RDS CAL) with Software Assurance, or RDS User Subscription Licenses | Not supported |

The table follows the prerequisites page (2026-09-29). Per-user access pricing is for external users only, and only users who connect in a month incur a charge (licensing page, 2025-11-07). Microsoft warns it also charges users who already hold an entitling license, and recommends keeping internal users in a subscription that is not enrolled.

Windows 10 support ended on October 14, 2025 (extended security updates page, 2026-02-27), and Windows Server 2016 reaches end of support on January 12, 2027 (end-of-support 2027 page, 2024-11-08). My rule of thumb: build new pools on Windows 11 and Windows Server 2022 or 2025.

On the Azure side, Microsoft says VM instances usually cost the most, with disks, bandwidth, profile storage and Azure Monitor data on top, and names autoscale, savings plans and reserved VM instances ([Azure Reservations](https://www.m365.fm/entity/azure-reservations/)) as levers (cost page, 2025-06-20).

## Example: what does a pooled deployment for 120 finance users consist of?

Illustrative example, all numbers assumed: 120 finance users work at once on one pooled host pool, with Outlook, Excel with large workbooks and one browser-based ERP application. The deployment consists of:

- one pooled host pool with a real maximum session limit, one desktop application group assigned to one Entra group, and one workspace;
- several session hosts of 8 vCPUs from one golden image;
- one premium Azure Files share in the same region for the FSLogix containers (Microsoft recommends premium shares for Medium, Heavy and Power workloads; profile storage page, 2025-06-20).

Microsoft's sizing guidance (2025-09-30) lists maximum users per vCPU: Light 6, Medium 4, Heavy 2, Power 1. Its workload table puts Outlook and PowerPoint under Heavy and names neither Excel nor ERP software. My rule of thumb: assume Heavy for this group (my reading of the table, not Microsoft's) and relax after a pilot.

| Class | Users per vCPU | vCPUs needed | Hosts of 8 vCPUs | With one spare host | Session ceiling per host |
|---|---|---|---|---|---|
| Medium | 4 | 120 / 4 = 30 | 4 | 5 (40 vCPUs) | 8 x 4 = 32 |
| Heavy | 2 | 120 / 2 = 60 | 8 | 9 (72 vCPUs) | 8 x 2 = 16 |

My rule of thumb: keep one spare host (N+1), so another can sit in drain mode during patching. The sizing page lists 8 vCPUs and 16 GB RAM as the minimum host, so treat the ceiling as an upper bound, not as the maximum session limit to enter. I found no Microsoft memory figure per session, and the sizing page's 30 GB minimum profile storage isn't stated per user or in total, so measure both in the pilot. See [Sizing a pooled host pool](https://www.m365.fm/community/u/mirko-p/blog/sizing-a-pooled-host-pool-users-per-vm-vm-size-and-cost/).

## Which limits and traps should you know before you promise anything?

As of December 22, 2026, Learn's Azure subscription and service limits page (content date 2026-08-04) lists these AVD limits:

| Object | Per | Limit |
|---|---|---|
| Workspaces | Microsoft Entra tenant | 1,300 |
| Host pools | Workspace | 400 |
| Application groups | Entra tenant | 1,000 (more via ticket) |
| RemoteApps | Application group | 500 |
| Role assignments | Any AVD object | 200 |
| Session hosts | Host pool | 10,000 |

My rule of thumb: assign Entra groups, not single users, because an object accepts only 200 role assignments. The same page sets vCPU quotas per region, so request increases for each region you deploy to. The documented traps are permanent or silent:

| Limit or trap | What Microsoft documents | Learn page (updated) |
|---|---|---|
| Host pool type | Can't change after creation | FAQ (2025-12-04) |
| Management approach, deployment scope | Both fixed at creation | Management approaches (2026-07-02), service architecture (2026-09-30) |
| Multi-session | No upgrade of a Pro or Enterprise VM, no on-premises Key Management Service activation, no production use outside the AVD service (approved access providers: Citrix, Omnissa) | Multi-session FAQ (2025-06-21) |
| Registration token | Valid 90 days: keep VMs online 20 minutes every 90 days, else remove the VM, reinstall the agent and re-register | FAQ (2025-12-04) |

AVD (classic), the older model managed through tenants and the RDS PowerShell module, was scheduled to retire on September 30, 2026, after which Microsoft says connections to classic resources are blocked (automatic migration page, 2025-06-20, still worded in the future tense; I found no post-retirement notice). Look for leftover classic tenants (not Microsoft Entra tenants), for example with Get-RdsTenant, the cmdlet that page names.

Microsoft runs the service components in around 40 Azure regions. You own resiliency, backup and recovery of the hosts, for example with availability zones, Azure Backup and Azure Site Recovery (service architecture page, 2026-09-30). The ephemeral OS disks page (2026-09-30) lists Azure Backup and Azure Site Recovery as unsupported for hosts with ephemeral OS disks. See [Disaster recovery for AVD](https://www.m365.fm/community/u/mirko-p/blog/disaster-recovery-for-azure-virtual-desktop-options-and-trade-offs/).

## When does Azure Virtual Desktop fit, and what do you do first?

AVD fits when you need multi-session desktops or published apps on hosts you size and scale yourself. Windows 365 fits when Microsoft should host one Cloud PC per user under a per-user per-month license (Windows 365 architecture page, 2024-12-19). Image and network control is not the difference: Windows 365 Enterprise also takes custom images and your own virtual network. My rule of thumb for a first pass:

| Situation | Leans toward |
|---|---|
| Shared multi-session desktops or a few published apps for many users | AVD, pooled |
| A dedicated, persistent desktop per user | Windows 365 (Microsoft hosts the Cloud PCs) or an AVD personal host pool whose VMs you size and scale |
| Hosts on premises, shared multi-session desktops | [AVD for Azure Local](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-for-azure-local-when-to-keep-session-hosts-close-to-the-data/), which supports Windows 11 Enterprise multi-session |
| Hosts on premises, Windows Server or single-session Windows | AVD Hybrid, generally available since September 2026 (what's-new page), without multi-session, autoscale, Start VM on Connect or session host configuration (hybrid overview, 2026-09-02) |

What to do first, in this order:

1. Settle identity and region: join type, internal or external users, each group's license, and the region for user latency and profile storage.
2. Inventory the apps and test each on a multi-session image. My rule of thumb: an app that can't run for several users at once points to personal pools.
3. Decide host pool type, management approach and deployment scope (none can change later) and plan the image build before the first host.
4. My rule of thumb: pilot one pooled host pool through a month-end or peak day and record CPU, memory and sign-in times before sizing.

If you inherit an environment, check:

- each pool's type, management approach and deployment scope;
- whether every application group has a workspace and an assigned group;
- whether FSLogix containers exist on the share;
- each group's license;
- classic leftovers and hosts offline for 90 days (token expired).

Then use the [first-week checklist after deploying Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/a-first-week-checklist-after-deploying-azure-virtual-desktop/).

## Related guides

- [Pooled or personal host pools: a decision guide](https://www.m365.fm/community/u/mirko-p/blog/pooled-or-personal-host-pools-a-decision-guide/): the type is permanent.
- [FSLogix profile containers explained](https://www.m365.fm/community/u/mirko-p/blog/fslogix-profile-containers-explained-roaming-profiles-for-pooled-desktops/): profile storage.
- [Azure Virtual Desktop licensing explained](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-licensing-explained/): contractors and partners.
- [What Azure Virtual Desktop really costs](https://www.m365.fm/community/u/mirko-p/blog/what-azure-virtual-desktop-really-costs-the-full-cost-model/): the estimate.
- [AVD or Windows 365: how to choose between them](https://www.m365.fm/community/u/mirko-p/blog/avd-or-windows-365-how-to-choose-between-them/): the full criteria.
- [Common AVD design mistakes and how to avoid them](https://www.m365.fm/community/u/mirko-p/blog/common-avd-design-mistakes-and-how-to-avoid-them/): the mistakes behind these traps.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-desktop/overview
- https://learn.microsoft.com/en-us/azure/virtual-desktop/terminology
- https://learn.microsoft.com/en-us/azure/virtual-desktop/prerequisites
- https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing
- https://learn.microsoft.com/en-us/azure/virtual-desktop/faq
- https://learn.microsoft.com/en-us/azure/virtual-desktop/deploy-azure-virtual-desktop
- https://learn.microsoft.com/en-us/azure/virtual-desktop/enroll-per-user-access-pricing
- https://learn.microsoft.com/en-us/azure/virtual-desktop/regional-host-pools
- https://learn.microsoft.com/en-us/azure/virtual-desktop/service-architecture-resilience
- https://learn.microsoft.com/en-us/azure/virtual-desktop/host-pool-management-approaches
- https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-ad-joined-session-hosts
- https://learn.microsoft.com/en-us/azure/virtual-desktop/authentication
- https://learn.microsoft.com/en-us/azure/virtual-desktop/fslogix-profile-containers
- https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile
- https://learn.microsoft.com/en-us/azure/virtual-desktop/windows-multisession-faq
- https://learn.microsoft.com/en-us/azure/virtual-desktop/windows-update-management-methodologies-session-hosts
- https://learn.microsoft.com/en-us/azure/virtual-desktop/drain-mode
- https://learn.microsoft.com/en-us/azure/virtual-desktop/whats-new
- https://learn.microsoft.com/en-us/azure/virtual-desktop/users/connect-windows
- https://learn.microsoft.com/en-us/azure/virtual-desktop/rdp-shortpath
- https://learn.microsoft.com/en-us/azure/virtual-desktop/deploy/session-hosts/ephemeral-os-disks
- https://learn.microsoft.com/en-us/azure/virtual-desktop/understand-estimate-costs
- https://learn.microsoft.com/en-us/azure/virtual-desktop/automatic-migration
- https://learn.microsoft.com/en-us/azure/virtual-desktop/understanding-extended-security-updates
- https://learn.microsoft.com/en-us/azure/virtual-desktop/hybrid-overview
- https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-local-overview
- https://learn.microsoft.com/en-us/windows-app/overview
- https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/session-host-virtual-machine-sizing-guidelines
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits
- https://learn.microsoft.com/en-us/lifecycle/end-of-support/end-of-support-2027
- https://learn.microsoft.com/en-us/windows-365/enterprise/architecture
- https://techcommunity.microsoft.com/blog/azurevirtualdesktopblog/enhanced-host-pool-management-for-azure-virtual-desktop-is-now-generally-availab/4534612
