# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Files vs Azure NetApp Files: Which Share to Pick (54 characters) |
| Meta description | Azure Files or Azure NetApp Files? Compare limits, billing, identity and networking, see the new file share resource and decide with a clear checklist. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/` |
| Main keyword | Azure Files vs Azure NetApp Files |
| Search intent | Commercial investigation with an admin follow-up: "Which Azure file service fits my workload, what will it cost to run, and how do I set it up without surprises?" Audience: Azure administrators replacing file servers, building FSLogix storage or hosting SAP, HPC and database file workloads |
| Secondary keywords | Azure Files tiers, Azure Files provisioned v2, Microsoft.FileShares, Azure NetApp Files service levels, Azure NetApp Files flexible service level, capacity pool, Azure File Sync, FSLogix storage Azure, SMB vs NFS Azure Files |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,578 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Files vs Azure NetApp Files comparison". Page one is dominated by Microsoft Learn ("Compare Azure Files and Azure NetApp Files" in many locales, plus "Compare access to Azure Files, Blob Storage, and Azure NetApp Files with NFS"), followed by review aggregators (G2, SourceForge), an older Tech Community architecture blog post on enterprise file shares and a Tech Community forum thread.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn comparison page (November 17, 2026) | Authoritative feature and limit tables for both services | No decision path, no billing explanation, no admin setup order, no word on the new Microsoft.FileShares model beyond a footnote |
| Microsoft Learn NFS comparison | Good for Linux and NFS-only choices | Ignores SMB, identity and Windows file server replacement |
| G2 and SourceForge comparisons | User ratings | No technical depth, no current limits |
| Tech Community blog and forum thread | Real-world opinions | Old numbers (100 TiB shares, 100,000 IOPS), predate provisioned v2 and the Flexible service level |

**Gaps this article fills:** It turns the raw tables into a decision: which workload goes where, how each service bills (provisioned v2 versus capacity pools), what the new top-level file share resource changes, how identity and networking differ, and how the Flexible service level changes the cost math. It includes a worked sizing example for FSLogix and SAP, a setup checklist for each service and a list of numbers in the unit videos that are outdated as of December 2026.

---

# Azure Files vs Azure NetApp Files: How to Choose the Right Cloud File Share

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Azure Files for most file shares: department shares, file server replacement with Azure File Sync, lift-and-shift apps, container volumes and FSLogix profiles for typical Azure Virtual Desktop pools. Microsoft itself says most workloads "work well on either" service [1]. Choose Azure NetApp Files when you need sub-millisecond latency, more than about 100,000 IOPS on one share, files or volumes larger than Azure Files allows, NFSv3 or dual-protocol access, or certified storage for SAP HANA and similar databases [1][9]. Azure Files bills per share (provisioned v2 is the recommended model); Azure NetApp Files bills the provisioned capacity pool by the hour, whether you fill it or not [4][11].

> **Key takeaways**
> - Azure Files is a storage platform service with SSD and HDD media tiers. An SSD share reaches 102,400 IOPS and 256 TiB; Azure NetApp Files reaches up to 450,000 IOPS per volume and 1 PiB per large volume by default (2 PiB on request), as of December 2026 [1][12].
> - Per-file limits are the hidden difference. An SSD file in Azure Files tops out at 8,000 IOPS and 1,024 MiB/s; in Azure NetApp Files a single file can use the full volume limit [1].
> - Use the provisioned v2 billing model for new Azure Files shares. Microsoft recommends it "unless you have a specific reason" for pay-as-you-go [4].
> - The new Microsoft.FileShares resource lets you create a file share without a storage account. It is generally available but supports only NFS as of December 2026 [5][6].
> - Azure NetApp Files needs a NetApp account, a capacity pool of at least 1 TiB and a delegated subnet before you get your first volume [10][15].
> - The Flexible service level decouples throughput from capacity, so you no longer buy empty terabytes to get speed [9].

> **About this unit:** This is unit 15 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers cloud file shares: Azure Files, its tiers and management models, and when Azure NetApp Files is worth the extra setup. The previous unit covered [VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/); the next one compares [App Service, AKS and Azure Virtual Desktop](https://www.m365.fm/learn/course/azure-administration-professional/azure-app-service-vs-aks/).

## What each service is, in one paragraph

**Azure Files** "provides fully managed file shares in the cloud that you can access through the industry-standard SMB and NFS protocols" [2]. You mount a share from Windows, Linux or macOS, and you can cache it on Windows servers with Azure File Sync [2][8]. It runs on the same Azure storage platform as Blob storage [1]. Microsoft names four typical jobs: replace or supplement on-premises file servers, lift and shift applications, simplify cloud development, and give stateful containers persistent volumes [2].

**Azure NetApp Files** is "an Azure native, first-party, enterprise-class, high-performance file storage service" built on NetApp ONTAP running on bare metal inside Azure datacenters [1]. It delivers volumes over SMB, NFSv3, NFSv4.1, dual protocol and an S3-compatible object REST API [1]. Microsoft positions it for workloads "deemed un-migratable" because of their latency and throughput needs [1].

The first unit video explains Azure Files through the pain of an old office file server. The second compares the two services as a family car and a sports car. The analogy is fair, but several of its numbers have changed; see the outdated statements section below.

## Azure Files vs Azure NetApp Files side by side (as of December 2026)

The following table condenses Microsoft's comparison page, which was last updated November 17, 2026 [1]. Azure Files values are for the provisioned v2 billing model.

| Category | Azure Files | Azure NetApp Files |
|---|---|---|
| Protocols | SMB 2.1, 3.0, 3.1.1; NFSv4.1; REST. A share is SMB or NFS, never both [3] | SMB 2.1 and 3.x, NFSv3, NFSv4.1, dual protocol, object REST API |
| Media tiers | SSD and HDD | Flexible, Standard, Premium, Ultra (all flash), plus cool access tiering to Blob |
| Minimum size | 32 GiB per share | 50 GiB per volume, 1 TiB minimum capacity pool |
| Maximum size | 256 TiB per share | 100 TiB regular volume; large volume 1 PiB by default, 2 PiB by request [12][13]; 7.2 PiB with cool access (preview) [14] |
| Maximum IOPS | SSD 102,400; HDD 50,000 per share | Up to 450,000 (Ultra, Premium, Flexible); up to 320,000 (Standard) |
| Maximum throughput | SSD 10,340 MiB/s; HDD 5,120 MiB/s per share | Up to 4.5 GiB/s regular volume, 12.5 GiB/s large volume |
| Maximum file size | 4 TiB | 16 TiB |
| Per-file IOPS and throughput | SSD up to 8,000 IOPS and 1,024 MiB/s; HDD 1,000 IOPS and 60 MiB/s | Up to the volume limit |
| Latency | Single-millisecond minimum (2 to 3 ms for small IO) | Sub-millisecond minimum (under 1 ms for random IO) |
| Redundancy | SSD: LRS, ZRS. HDD: LRS, ZRS, GRS, GZRS | Built-in local HA, availability zones, cross-zone and cross-region replication |
| Internet access | Yes, SMB 3.x over TCP 445 [17] | No; virtual network, VPN, ExpressRoute, Virtual WAN |
| Snapshots | 200 per share [3] | 255 per volume [12] |
| Backup | Azure Backup for SMB shares | Azure NetApp Files backup |

Three rows decide most real cases:

1. **Per-file limits.** A single large file in Azure Files is capped well below the share limit. Render outputs, database files and simulation data that live in a few big files hit this ceiling first. Azure NetApp Files has no separate per-file cap [1].
2. **Latency.** Two to three milliseconds is fine for documents and profiles, not for a database log that waits on every write.
3. **Protocols.** If one dataset must be reachable over SMB and NFS at the same time, Azure Files cannot do it on one share [3]. Azure NetApp Files offers dual-protocol volumes [1].

## Azure Files in practice

### Two management models

Azure Files now has two ways to create a share [3]:

- **Classic file shares** live inside a storage account (`Microsoft.Storage`). They support SMB and NFS, all billing models and every redundancy option.
- **File shares** (`Microsoft.FileShares`) are top-level Azure resources "without a storage account", with "per-share networking, billing, and security" [3].

The first video describes the problem with the old model well: all shares in one storage account shared one set of limits, one network firewall, two all-powerful account keys and one bill. The new resource fixes this. Microsoft announced it as generally available in the second quarter of 2026, with "dedicated performance, security, networking, and billing" per share and "up to 10,000 shares per subscription per region" [6]. In the fourth quarter of 2026 it expanded to 51 regions [6].

The limits matter, as of December 2026 [5][3]:

- NFS only. "If you need SMB, see Create a classic file share" [5].
- SSD is generally available; HDD for NFS is in preview and only through PowerShell or Azure CLI, not the portal [5][6].
- Only the provisioned v2 billing model, LRS or ZRS for SSD, LRS for HDD, no geo-redundancy [5].
- No customer-managed keys for encryption at rest [3].
- Network access uses per-share private endpoints or service endpoints [5].

The video says SMB support and the HDD tier "will follow". HDD has partly arrived (NFS, preview). SMB support for the new resource is still not available as of December 2026. So for a Windows file server replacement, you still create a classic share in a storage account.

### Billing models

Azure Files offers three billing models. Pick deliberately, because the model is set on the storage account [4]:

| Model | How you pay | Available for | Use it when |
|---|---|---|---|
| Provisioned v2 | You set storage, IOPS and throughput independently and pay for what you provision | SSD and HDD, SMB and NFS, classic and Microsoft.FileShares | Default for every new share |
| Provisioned v1 | You provision storage; IOPS and throughput follow from it | SSD only | Existing premium shares; an in-place upgrade to v2 is in limited preview [6] |
| Pay-as-you-go | You pay for used storage plus transactions, with transaction optimized, hot and cool access tiers | HDD SMB classic shares only | Specific reasons only |

Microsoft's guidance is direct: "Use the provisioned v2 model unless you have a specific reason to use the pay-as-you-go model" [4]. Pay-as-you-go "can be difficult to plan for as part of a budgeting process" because transactions depend on user behavior [4].

**How provisioned v2 sizing works.** When you enter a share size, Azure recommends IOPS and throughput. For SSD the recommendation is 3,000 IOPS plus 1 IOPS per provisioned GiB (maximum 102,400) and 100 MiB/s plus 0.1 MiB/s per GiB (maximum 10,340) [4]. You can override both, but guardrails cap each value at five times its recommendation for that size [4]. Microsoft's own example: a 32 GiB SSD share has a recommended 3,032 IOPS, so you can provision at most 15,160 [4]. Need more? Provision more storage to raise the ceiling.

**If you still use pay-as-you-go.** Start a migration in the transaction optimized tier, because migration generates many transactions. After a few weeks of normal use, check transactions in **Storage account > Monitoring > Metrics**, metric namespace "File", metric "Transactions", split by "API Name", and price the tiers in the calculator [4]. Microsoft also recommends one share per pay-as-you-go storage account if you want clear billing [4].

### Storage account limits to plan around

For classic shares the storage account still matters: 250 storage accounts per subscription per region by default (raisable to 500), at most 50 classic shares in a provisioned v2 account, and up to 400 virtual network rules per account [7]. One account per department or workload keeps networking, keys and cost reports separate.

### Identity and access

Azure Files is the richer service for Windows identity. For SMB shares you can use on-premises AD DS, Microsoft Entra Domain Services or Microsoft Entra Kerberos; Linux SMB clients can use Kerberos through AD DS or Entra Domain Services [3]. Two 2026 changes matter [6]:

- **Entra-only identities for SMB are generally available.** Cloud-only users can access SMB shares with "no Active Directory, hybrid sync, or managed domain controllers required".
- **Managed identities for SMB are generally available.** Windows and Linux VMs and AKS workload identity can access shares "without secrets, passwords, or key distribution".

macOS access with Entra ID was in public preview as of the second quarter of 2026 [6]. NFS shares do not use identity at all: they use "host-based authentication" and network rules [3]. That is why the video's statement that users "sign in with normal credentials" applies to SMB only.

### Encryption and networking

Encryption in transit is on by default: SMB mounts must use SMB 3.x with encryption, and REST calls must use HTTPS [3]. You can turn it off for legacy clients, but SMB 2.1 then only works from inside the same Azure region [3]. For on-premises clients, plan a private endpoint reached over VPN or ExpressRoute, because "many organizations and internet service providers block" outbound TCP 445 [17]. The networking side is covered in [unit 12 on virtual networks](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/) and [unit 14 on VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/).

### Azure File Sync for hybrid sites

Azure File Sync keeps the Azure file share as the source and caches it on Windows servers [8]. The setup has five steps: deploy a Storage Sync Service, install the agent on each server, register the servers, create a sync group that links the Azure share (cloud endpoint) with a server folder (server endpoint), then let files sync and optionally enable cloud tiering [8]. Cloud tiering keeps "only the most frequently accessed files locally" while the full namespace stays visible [8]. For a failed branch server, you install a new Windows Server with the agent and let the namespace download again [8]. Azure NetApp Files has no equivalent built-in service; NetApp offers its own caching products [1].

### Data protection

Azure Files offers share snapshots (incremental, up to 200 per share, kept up to 10 years), soft delete at the storage account level (on by default for new accounts) and Azure Backup for SMB shares [3]. Azure Backup "takes a delete lock on a storage account as soon as any file share within it is configured for backup" [3]. Backup design is part of [unit 18 on Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/). Note that Azure Backup integration covers SMB shares only [1].

## Azure NetApp Files in practice

### The storage hierarchy

Azure NetApp Files has three levels, and you need all three before the first volume exists [10]:

1. **NetApp account.** A regional administrative grouping. It "isn't the same as your general Azure storage account".
2. **Capacity pool.** Provisioned capacity with one service level. "The capacity is provisioned by the fixed SKUs that you purchased." You cannot move a pool to another NetApp account, and you cannot delete it while volumes exist.
3. **Volume.** The share your clients mount, with a quota from the pool.

You also need a **delegated subnet**. "You must delegate a subnet to Azure NetApp Files", with the delegation `Microsoft.NetApp/volumes`, and "in each VNet, only one subnet can be delegated" [15]. Plan the address space with your network team before the project starts.

### Service levels and throughput

The service level of the capacity pool decides throughput per TiB of volume quota [9]:

| Service level | Throughput |
|---|---|
| Standard | Up to 16 MiB/s per TiB |
| Premium | Up to 64 MiB/s per TiB |
| Ultra | Up to 128 MiB/s per TiB |
| Flexible | Set independently: minimum 128 MiB/s per pool, maximum 5 x 128 MiB/s x pool size in TiB |

With an **auto QoS** pool, each volume gets throughput from its quota. Microsoft's example: a 2 TiB volume in a Premium pool gets 128 MiB/s [9]. With a **manual QoS** pool, you assign size and throughput per volume, within the pool total [9]. The Flexible level "is only supported for new manual QoS capacity pools" [9]. Cool access, which tiers cold blocks to Blob storage, works with all four levels [9].

### Billing: you pay for the pool

This is the biggest cost difference to Azure Files. The capacity pool "is billed on its provisioned size, independent of how much volume capacity is allocated or how much data is written" [11]. The service measures pool size, service level and (for Flexible) throughput every hour, and the monthly bill adds up the hourly readings [11]. Two consequences:

- **Right-size often.** Pools and volumes can be resized "in place without downtime", and billing follows "at the next hourly meter reading" [11]. Shrink pools after a migration or a project peak.
- **Snapshots are not free space.** Snapshots consume capacity against the volume quota and are not billed separately [11]. A volume full of snapshots needs a bigger quota, which may need a bigger pool.

Flexible pools have two meters: capacity per GiB-hour and throughput above the 128 MiB/s baseline per MiB/s-hour [11].

### Limits to know (as of December 2026)

From the resource limits and large volume pages [12][13][14]:

- Regular volumes: 50 GiB to 100 TiB; manual QoS volumes up to 4,500 MiB/s.
- Large volumes: 50 TiB to 1 PiB by default, 2 PiB by special request; up to 12,800 MiB/s.
- Breakthrough mode for large volumes: you must request the feature; sizes from 2,400 GiB to 2,400 TiB; "up to 80 GiB/s throughput depending on your workload's characteristics".
- 1,000 volumes per capacity pool and 2,000 volumes per subscription (adjustable); 255 snapshots per volume.
- Extra-large volumes up to 7.2 PiB with cool access are in preview and need a waitlist request [14].

The comparison page lists 2 PiB without the "by request" note [1], but the limits page sets 1 PiB as the default [12]. Plan with 1 PiB.

## Decision guide: which workload goes where

| Workload | Recommended service | Why |
|---|---|---|
| Department and team shares replacing a Windows file server | Azure Files (SMB, classic, provisioned v2) | AD DS or Entra identity, ACLs, Azure File Sync, Azure Backup |
| Branch offices that need local speed | Azure Files with Azure File Sync | Cloud tiering and multi-site sync [8] |
| FSLogix profiles for a typical Azure Virtual Desktop pool | Azure Files | Microsoft recommends Azure Files "for most of our customers" [16] |
| FSLogix for very large pools with strict logon targets | Azure NetApp Files | Higher IOPS per volume, lower latency [16][1] |
| Linux app data, NFS for containers | Azure Files NFS (Microsoft.FileShares) | Per-share isolation and billing, no storage account [5] |
| SAP HANA, Oracle, SQL Server on file storage | Azure NetApp Files | Sub-millisecond latency, manual QoS per volume [9][1] |
| HPC, EDA, rendering with large shared datasets | Azure NetApp Files (large volumes, breakthrough mode) | No per-file limit, very high throughput [1][14] |
| One dataset for Windows and Linux clients at once | Azure NetApp Files dual protocol | Azure Files shares are SMB or NFS only [3] |
| Small archive or rarely used shares | Azure Files HDD | Lowest entry point, 32 GiB minimum |
| Access from the internet without VPN | Azure Files SMB 3.x, if TCP 445 is open | Azure NetApp Files is private networking only [1]; many ISPs block 445 [17] |

A practical rule: start with Azure Files, measure, and move individual workloads to Azure NetApp Files when per-file limits, latency or IOPS are proven bottlenecks.

## Worked example 1: FSLogix storage for 800 pooled desktop users

**Situation.** A company runs 800 users on pooled Azure Virtual Desktop session hosts. Profiles average 5 GiB. Most users sign in between 8:00 and 8:30.

**Step 1: capacity.** 800 x 5 GiB = 4,000 GiB, plus 25 percent growth headroom gives about 5,000 GiB.

**Step 2: performance on Azure Files SSD provisioned v2.** The recommendation formula gives 3,000 + 5,000 = 8,000 IOPS and 100 + 500 = 600 MiB/s [4]. The guardrail allows up to five times that: 40,000 IOPS and 3,000 MiB/s, without adding storage [4]. You can start with the recommendation and raise IOPS only for the morning peak if metrics show throttling.

**Step 3: identity.** Use AD DS or Entra Kerberos for the SMB share so FSLogix can use NTFS permissions per user folder [3].

**Step 4: decision.** 8,000 to 40,000 IOPS is well inside the SSD share limit of 102,400 [1]. Azure Files fits. Azure NetApp Files would only be worth testing if the logon storm needs more than one share can deliver, or if logon time targets are missed after tuning. The video's claim that logons drop "from 20 to 30 seconds to under 5" with Azure NetApp Files is a field anecdote, not a Microsoft figure; measure in your own pilot.

## Worked example 2: SAP HANA volumes with the Flexible service level

**Situation.** A SAP team needs four volumes. Microsoft's example layout for a manual QoS pool is: data 4 TiB at 704 MiB/s, log 0.5 TiB at 256 MiB/s, shared 1 TiB at 64 MiB/s, backup 4.5 TiB at 256 MiB/s [9]. That is 10 TiB and 1,280 MiB/s.

**Option A: Premium manual QoS.** Premium delivers 64 MiB/s per TiB of pool. 1,280 MiB/s needs a 20 TiB pool, so you pay for 10 TiB you do not need [9].

**Option B: Flexible.** A 10 TiB Flexible pool can deliver up to 5 x 128 x 10 = 6,400 MiB/s [9]. You provision the 10 TiB and only the throughput you assign, with the first 128 MiB/s included as baseline [11].

**Check the video's math.** The second video says that with Flexible "you can now have a 1 TB pool with 1 GB per second throughput". The documented ceiling for a 1 TiB Flexible pool is 640 MiB/s; 1,024 MiB/s needs at least a 2 TiB pool (ceiling 1,280 MiB/s) [9]. The underlying point is right: on the Standard level, 1,024 MiB/s would need a 64 TiB pool (64 x 16 MiB/s). Flexible removes most of that waste.

## Setup checklists

### Azure Files (classic SMB share)

1. Create a storage account with the **FileStorage** kind and a provisioned v2 SKU (SSD or HDD) [7].
2. Choose LRS or ZRS (SSD), or up to GZRS (HDD) [1].
3. Create the share, accept or adjust recommended IOPS and throughput [4].
4. Configure identity-based access (AD DS, Entra Domain Services or Entra Kerberos) and Windows ACLs [3].
5. Add a private endpoint, disable public access where possible [3].
6. Confirm soft delete, configure snapshots or Azure Backup [3].
7. Map the drive or deploy Azure File Sync [8].

### Azure NetApp Files

1. Create a NetApp account in the target region [10].
2. Delegate one subnet in the VNet to `Microsoft.NetApp/volumes` [15].
3. Create a capacity pool (minimum 1 TiB), choose service level and QoS type [1][9].
4. For SMB, create an Active Directory connection (AD DS or Entra Domain Services) [1].
5. Create volumes with quota, protocol and, for manual QoS, throughput [9].
6. Set snapshot policies, backup and, if needed, cross-zone or cross-region replication [1].
7. Review pool size monthly; billing follows the provisioned pool, not used data [11].

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing Azure NetApp Files "because it is faster" for office shares | Paying for at least a 1 TiB pool per service level, more setup, no File Sync | Start with Azure Files, move proven bottlenecks |
| Putting many busy classic shares in one storage account | Shared limits, one firewall, account keys that open everything | One account per workload, or Microsoft.FileShares for NFS |
| Using pay-as-you-go for new shares | Unpredictable bills driven by transactions | Provisioned v2 [4] |
| Planning on SMB with Microsoft.FileShares | Feature not available | Classic share for SMB as of December 2026 [5] |
| Forgetting the delegated subnet | Volume creation fails, network redesign | Plan one delegated subnet per VNet early [15] |
| Leaving an oversized pool after migration | Paying for empty provisioned capacity every hour | Shrink pools after the peak [11] |
| Assuming NFS shares use Entra ID | NFS uses host-based authentication | Lock down with private endpoints and network rules [3] |

## Outdated statements in the unit videos

The videos were recorded before several 2026 changes. Use these current values (as of December 2026):

| Video statement | Current documentation |
|---|---|
| Azure Files premium limited to 100,000 IOPS per share | 102,400 IOPS per SSD share [1] |
| Azure Files limited to 100 TB per share | 256 TiB per share with provisioned v2 [1] |
| Azure Files throughput 300 MB/s egress and 200 MB/s ingress per file | SSD files up to 1,024 MiB/s; HDD 60 MiB/s [1] |
| Azure NetApp Files 250 snapshots per volume | 255 snapshots per volume [12] |
| Breakthrough mode up to 50 Gbit/s | Up to 80 GiB/s depending on workload [14] |
| New file share resource: SSD and NFS only, SMB and HDD to follow | NFS HDD is in preview; SMB is still not supported [5][6] |

The SAP backup example (2.3 TB in about two minutes) and the 99.99 percent availability figure come from the video, not from the pages used for this article. Check the current Azure NetApp Files SLA page before you quote an availability number in a design document.

## FAQ

### What is the difference between Azure Files and Azure NetApp Files?

Both are fully managed file services. Azure Files runs on the Azure storage platform, supports SMB or NFS per share, Azure File Sync and internet access over SMB 3.x. Azure NetApp Files runs NetApp ONTAP on bare metal in Azure, offers sub-millisecond latency, dual-protocol volumes and up to 450,000 IOPS per volume, and is reachable only through private networking [1].

### Is Azure NetApp Files more expensive than Azure Files?

Usually yes for small and medium shares, because you pay for a capacity pool of at least 1 TiB by the hour, whatever you store [1][11]. For high-throughput workloads the Flexible service level can be cheaper than over-provisioning Azure Files or a fixed-ratio pool [9]. Compare with the Azure pricing calculator; prices vary by region.

### Can I use Azure Files for FSLogix profile containers?

Yes. Microsoft recommends "storing FSLogix profile containers on Azure Files for most of our customers" [16]. Use an SSD share for pooled host pools. Note that the FSLogix storage page still shows older Azure Files limits (100 TiB, 100,000 IOPS) as of December 2026 [16].

### What is Microsoft.FileShares in Azure Files?

It is the new management model that creates a file share as its own Azure resource without a storage account, with its own limits, network rules and bill. It is generally available, supports NFS only and uses the provisioned v2 billing model, as of December 2026 [5][6].

### Which Azure Files tier should I choose?

For new shares, choose SSD or HDD with provisioned v2. SSD fits profiles, apps and anything latency sensitive; HDD fits general shares and archives [4]. The transaction optimized, hot and cool tiers only exist in the pay-as-you-go model for HDD SMB shares [4].

### Does Azure NetApp Files support Microsoft Entra ID?

For SMB, Azure NetApp Files uses AD DS or Microsoft Entra Domain Services; Microsoft Entra Kerberos is listed for Azure Files, not for Azure NetApp Files [1]. For NFS it supports LDAP integration with AD DS and other directory servers [1].

## Conclusion and next steps

Azure Files and Azure NetApp Files are not rivals for the same job. Azure Files is the default for shares, profiles, hybrid sync and container volumes, and the new Microsoft.FileShares model makes NFS shares simpler to run. Azure NetApp Files earns its place when latency, per-file throughput, very large volumes or dual-protocol access are real requirements. The cost models differ as much as the limits: Azure Files bills each share's provisioned values, Azure NetApp Files bills the pool every hour.

Do this next:

1. List your file workloads with size, peak IOPS, latency need and protocol.
2. Put everything on Azure Files provisioned v2 unless a row in the decision guide points elsewhere.
3. For Azure NetApp Files candidates, run a pilot with a Flexible pool and measure.
4. Plan networking first: private endpoints for Azure Files, one delegated subnet per VNet for Azure NetApp Files.
5. Review pool and share sizes monthly.

Continue with [unit 16 on App Service, AKS and Azure Virtual Desktop](https://www.m365.fm/learn/course/azure-administration-professional/azure-app-service-vs-aks/), where FSLogix storage meets the desktop platform. Protection for these shares follows in [unit 18 on Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/), and zone design in [unit 17 on availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/). Glossary entries on m365.fm: [Azure Files](https://www.m365.fm/entity/azure-files/), [Azure NetApp Files](https://www.m365.fm/entity/azure-netapp-files/), [Azure File Sync](https://www.m365.fm/entity/azure-file-sync/), [Azure storage account](https://www.m365.fm/entity/azure-storage-account/), [Azure Storage redundancy](https://www.m365.fm/entity/azure-storage-redundancy/), [FSLogix profile container](https://www.m365.fm/entity/fslogix-profile-container/) and [Microsoft Entra Kerberos for Azure Files](https://www.m365.fm/entity/entra-kerberos-azure-files/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the page's last updated date (ms.date) where available. Most pages were read as Markdown source from the public MicrosoftDocs/azure-docs repository, which publishes to the Microsoft Learn URLs below.

1. Compare Azure Files and Azure NetApp Files (November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/storage-files-netapp-comparison (S)
2. What is Azure Files? (August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction (S)
3. Plan for an Azure Files deployment (November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/storage-files-planning (S)
4. Understand Azure Files billing models (November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/understanding-billing (S)
5. Create an Azure file share with Microsoft.FileShares (November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/create-file-share (S)
6. What's new in Azure Files and Azure File Sync (November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/files-whats-new (S)
7. Azure Files scalability and performance targets (October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/storage-files-scale-targets (S)
8. What is Azure File Sync? (August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-introduction (S)
9. Service levels for Azure NetApp Files (February 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-service-levels (S)
10. Storage hierarchy of Azure NetApp Files (February 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-understand-storage-hierarchy (S)
11. Cost model for Azure NetApp Files (June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-cost-model (S)
12. Resource limits for Azure NetApp Files (October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-resource-limits (S)
13. Understand large volumes in Azure NetApp Files (November 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/large-volumes (S)
14. Requirements and considerations for large volumes (August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/large-volumes-requirements-considerations (S)
15. Delegate a subnet to Azure NetApp Files (June 27, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-delegate-subnet (S)
16. Storage options for FSLogix profile containers in Azure Virtual Desktop (last updated June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile (S)
17. Networking considerations for Azure Files (October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/storage/files/storage-files-networking-overview (S, opened December 8, 2026 in Round B)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Compare access to Azure Files, Blob Storage, and Azure NetApp Files with NFS", G2 "Azure Files vs Azure NetApp Files", SourceForge comparison, Tech Community "Enterprise file shares on Azure" and a Tech Community forum thread "Azure Files vs Azure NetApp Files".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 15 "Azure Files or NetApp Files?". Videos: u8jldKJ95JM "Azure Files Explained: Cloud File Shares Without a Server" (15:48) and zL_v7cZpMf8 "Azure NetApp Files Explained: Use Cases and Azure Files" (15:28). English summaries and German transcripts read in large parts.
- Outdated video numbers corrected in a table: Azure Files IOPS, share size and per-file throughput; snapshot count; breakthrough mode throughput; Flexible pool math (1 TiB cannot reach 1 GiB/s); Microsoft.FileShares roadmap. Not verified and labeled as such: SAP backup timing, VDI logon improvement, 99.99 percent SLA.
- Source conflict: comparison page [1] lists 2 PiB large volumes; large volume page [13] says 1 PiB default, 2 PiB by special request. Article uses [13] for planning and mentions [1].
- FSLogix storage page [16] is from June 2025 and shows old Azure Files limits; flagged in the FAQ.
- Boundaries: networking details (private endpoints, VPN) are in units 12 and 14; Azure Backup in unit 18; zone and region redundancy in unit 17; Azure Virtual Desktop itself in unit 16.
- Our recommendation, not from a source: "start with Azure Files, move proven bottlenecks", the decision table rows that go beyond Microsoft's own wording, the worked examples (illustrative numbers), common mistakes.
- Volatile: Microsoft.FileShares protocol and region support, NFS HDD preview, provisioned v1 to v2 upgrade preview, Azure NetApp Files limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries and German transcripts of both videos and 16 sources opened today (all Microsoft Learn, mostly read as Markdown source from MicrosoftDocs/azure-docs; the FSLogix page through WebFetch). No pre-written source article exists for this course.
- Internal links: course page (3x), units 12, 14 (previous), 16 (next), 17, 18 (slugs from `artikel-slugs.txt`); entities azure-files, azure-netapp-files, azure-file-sync, azure-storage-account, azure-storage-redundancy, fslogix-profile-container, entra-kerberos-azure-files, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,549.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Prices: no dollar figures used; Azure pricing pages vary by region.

### Round A: fact check 2026-12-08

- Azure Files limits confirmed against scale targets [7] and comparison page [1] (256 TiB, 102,400 IOPS, 10,340 MiB/s SSD; HDD 50,000 IOPS, 5,120 MiB/s; per-file 8,000 IOPS and 1,024 MiB/s; 200 snapshots [3]). Microsoft.FileShares GA, NFS only, NFS HDD preview (both models), 51 regions, v1 to v2 upgrade limited preview confirmed [5][6]. FSLogix page still shows old limits, confirmed [16].
- Large volume maximum: resource limits [12] say 1 PiB default, adjustable on request; large volume page [13] says 2 PiB by special request; comparison page [1] says 2 PiB. Corrected the key takeaway and comparison table (they said 2 PiB without the request note). Added that 7.2 PiB extra-large volumes with cool access are preview [14]. Breakthrough mode 2,400 TiB and 80 GiB/s confirmed.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion) after Round A: 4,594. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; main keyword added to the first comparison H2. Meta title 54, meta description 151 characters; FAQ 6; course page linked 2x; prev (unit 14) and next (unit 16) links correct.
- Expert fix: SMB over the internet needs outbound TCP 445, which many ISPs and organizations block; added to the comparison table, networking section and decision table; new source [17].
- Trimmed the video paragraph and the duplicated 1 PiB/2 PiB note to stay under 4,600 words. FSLogix: this unit keeps the sizing; unit 16 now only links here.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion) after Round B: 4,578. No exam codes, no em dashes, no YouTube links.
