---
title: "What Is Azure NetApp Files? When to Use It Over Azure Files"
summary: "Azure NetApp Files is Microsoft's first-party, sub-millisecond file storage for SAP HANA, HPC, databases and VDI. How it works and when it beats Azure Files."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-netapp-files, azure-files, sap-hana, azure-virtual-desktop, network-file-system]
video: zL_v7cZpMf8
video_title: "Azure NetApp Files   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure NetApp Files is an Azure-native, first-party, enterprise-class file storage service that serves volumes over NFSv3, NFSv4.1, SMB and dual protocol."
  - "The hierarchy is NetApp account, capacity pool, volume. A capacity pool starts at 1 TiB with Standard network features and has one service level."
  - "Service levels are Standard (16 MiB/s per TiB), Premium (64 MiB/s per TiB), Ultra (128 MiB/s per TiB) and Flexible, which separates throughput from capacity."
  - "Microsoft lists up to 450k IOPS per volume (Premium, Ultra and Flexible) and sub-millisecond latency, against up to 102,400 IOPS and 2 to 3 ms for small IO on Azure Files SSD shares."
  - "For SAP HANA, /hana/data and /hana/log volumes on Azure NetApp Files must use NFSv4.1, and latency to the volume should stay below 1 millisecond."
  - "My rule of thumb: start with Azure Files and move to Azure NetApp Files only when a measured latency, per-file throughput or protocol need forces it."
faq:
  - q: "Is Azure NetApp Files a third-party marketplace product?"
    a: "No. Microsoft describes it as an Azure-native, first-party service. You create it in the Azure portal or with the CLI, REST API or templates, it's billed through your Azure subscription, and support runs through Azure. NetApp technology runs underneath, but you don't manage any NetApp hardware or software yourself."
  - q: "What is the smallest Azure NetApp Files deployment I can create?"
    a: "The smallest capacity pool is 1 TiB, as long as every volume in it uses Standard network features. If any volume uses Basic network features, the minimum is 4 TiB. Inside the pool, a regular volume can be as small as 50 GiB."
  - q: "Can Azure NetApp Files replace backups with snapshots?"
    a: "Not on its own. Snapshots live on the same storage as the volume, so Microsoft's SAP guidance says at least one snapshot per day must be protected to a different location. Use Azure NetApp Files backup or cross-region replication for that copy."
  - q: "Does Azure NetApp Files support Microsoft Entra-only identities for SMB?"
    a: "Microsoft's comparison page lists Active Directory Domain Services and Microsoft Entra Domain Services for SMB on Azure NetApp Files, but not Microsoft Entra Kerberos. Azure Files lists all three. If your session hosts are Entra-joined without a domain, plan identity before you choose the storage."
  - q: "Can I change the performance of a volume later?"
    a: "Yes. You change the service level by moving the volume to a capacity pool with another service level in the same NetApp account. Microsoft says this needs no data migration and doesn't affect access to the volume. Flexible pools can't be converted to or from Standard, Premium or Ultra. With manual QoS you also set throughput per volume, independent of its size, within the pool's total throughput."
---

Azure NetApp Files is a first-party, high-performance file storage service in Azure that serves volumes over NFS, SMB or both, with sub-millisecond latency. Use it when a workload such as SAP HANA, an HPC cluster, a large database or a busy virtual desktop farm needs more IOPS, lower latency or more per-file throughput than Azure Files gives you.

It is not a replacement for Azure Files, and most file shares don't need it. The choice comes down to latency, per-file limits, protocol needs and data management, which the comparison table below sets side by side.

## What is Azure NetApp Files?

Azure NetApp Files is an Azure-native, enterprise-class file service built on NetApp technology and operated by Microsoft. You don't patch filers or replace disks. You create volumes, pick a service level and mount them.

Microsoft documents these core capabilities:

- **Protocols:** NFSv3, NFSv4.1, SMB 3.0 and 3.1.1, and dual-protocol volumes that serve Linux and Windows clients at the same time. An object REST API based on the S3 protocol is also available.
- **Data protection:** space-efficient snapshots (up to 255 per volume), snapshot restore to a new volume, in-place volume revert, backup, and cross-region and cross-zone replication.
- **Scale:** regular volumes from 50 GiB to 100 TiB, and large volumes from 50 TiB up to 1 PiB by default. Larger sizes, up to 7.2 PiB, are available on request depending on regional capacity.
- **Security:** encryption in transit and at rest with platform- or customer-managed keys, Active Directory or LDAP authentication, export policies, Azure RBAC and ransomware protection per volume.

## How is Azure NetApp Files structured?

Azure NetApp Files uses a three-level hierarchy: a NetApp account contains capacity pools, and a capacity pool contains volumes. Capacity is provisioned and measured at the pool level, not by what the volumes consume.

- **NetApp account:** a regional administrative container. It is not an Azure storage account.
- **Capacity pool:** has exactly one service level. The minimum is 1 TiB if all volumes use Standard network features (4 TiB otherwise), and the maximum is 2,048 TiB.
- **Volume:** the mountable share. Its quota counts against the pool's capacity.

Throughput depends on the service level and the QoS type. With **auto QoS**, a volume's throughput grows with its quota. With **manual QoS**, you assign throughput to each volume independently, up to the pool total. Switching a pool to manual QoS is permanent.

| Service level | Throughput per provisioned TiB | Note |
|---|---|---|
| Standard | up to 16 MiB/s | Capacity-heavy shares |
| Premium | up to 64 MiB/s | General databases and apps |
| Ultra | up to 128 MiB/s | Latency-critical workloads |
| Flexible | 128 MiB/s baseline per pool, up to 5 x 128 MiB/s per TiB | Manual QoS pools only, throughput set separately from capacity |

The Flexible level fixes a common sizing problem: a small database that needs a lot of throughput used to force you into a much larger pool than the data required. With Flexible, both a 1 TiB and a 10 TiB pool get the same 128 MiB/s baseline, and you add throughput only where needed.

## When should you use Azure NetApp Files?

Use Azure NetApp Files when storage latency or throughput limits the application. Microsoft's solution architectures group the main fits into SAP, databases (Oracle, SQL Server), HPC, virtual desktops and Azure VMware Solution datastores.

**SAP HANA.** HANA keeps data in memory but still writes redo logs and data to disk. Microsoft requires NFSv4.1 for /hana/data and /hana/log on Azure NetApp Files (NFSv3 isn't supported there) and asks you to verify latency below 1 millisecond from the database server. The **application volume group for SAP HANA** places volumes close to the VMs for the lowest latency, at the cost of pinning the VM to one datacenter. HANA also supports storage-based snapshot backups, which makes Azure NetApp Files snapshots a fast backup path. For the wider SAP picture, see [SAP on Azure explained](https://www.m365.fm/community/u/mirko-p/blog/azure-meets-sap-sap-on-azure-explained/).

**HPC and electronic design automation.** Hundreds of compute nodes reading and writing the same data sets need shared storage without per-file limits. On Azure Files, a single file on an SSD share is capped at 1,024 MiB/s and 8,000 IOPS. Azure NetApp Files lets one file use the full volume limit, up to 4,500 MiB/s on a regular volume and 12,800 MiB/s on a large volume.

**Azure Virtual Desktop.** FSLogix profile containers suffer when hundreds of users log on at 9:00. Microsoft states Azure NetApp Files can provide up to 450,000 IOPS with sub-millisecond latency for AVD, and that you can roll back a single profile from the `~snapshot` directory. If you are choosing profile storage today, note that Microsoft's Azure Virtual Desktop storage guidance says: "We recommend storing FSLogix profile containers on Azure Files for most of our customers." It lists Azure NetApp Files as the option from general purpose to enterprise scale. [Azure Files or Azure NetApp Files for FSLogix](https://www.m365.fm/community/u/mirko-p/blog/azure-files-or-azure-netapp-files-for-fslogix-cost-and-performance-compared/) compares both in detail.

## How does Azure NetApp Files compare to Azure Files?

Both are managed file shares. [Azure Files](https://www.m365.fm/entity/azure-files/) is the general-purpose default. Azure NetApp Files trades a larger minimum footprint for higher ceilings and richer data management.

| | Azure Files (SSD) | Azure NetApp Files |
|---|---|---|
| Protocols | SMB, NFSv4.1, REST | SMB, NFSv3, NFSv4.1, dual protocol, S3-compatible object API |
| Minimum size | 32 GiB share | 50 GiB volume in a 1 TiB pool |
| Maximum size | 256 TiB per share | 100 TiB regular, 1 PiB large volume (more on request) |
| Maximum IOPS | 102,400 per share | up to 450k per volume (320k on Standard) |
| Maximum throughput | 10,340 MiB/s per share | up to 4.5 GiB/s regular, 12.5 GiB/s large volume |
| Per-file limits | up to 8,000 IOPS, 1,024 MiB/s | up to the volume limit |
| Latency | 2 to 3 ms for small IO | below 1 ms for random IO |
| SMB identity | AD DS, Entra Domain Services, Entra Kerberos | AD DS, Entra Domain Services |

Note the share-level throughput: Azure Files SSD now reaches higher totals than a regular Azure NetApp Files volume. The real differences are latency, per-file limits, NFSv3 and dual protocol, and data management features such as near-instant volume revert, single-file restore and snapshot clones.

## What should you check before choosing Azure NetApp Files?

Check region support, identity and network design before you check performance. Azure NetApp Files needs a delegated subnet in your virtual network, SMB volumes need Active Directory, and feature availability differs by region.

My recommendation:

1. Measure first. If your application doesn't wait on storage, faster storage won't help.
2. Start with Azure Files for department shares, backup targets and most FSLogix profiles.
3. Choose Azure NetApp Files for SAP HANA, latency-sensitive databases, large shared HPC data sets, NFSv3 or dual-protocol needs, and VDI farms that have outgrown Azure Files.
4. Size the capacity pool, not just the volume, and use manual QoS or the Flexible level so you don't buy capacity only to get throughput.
5. Treat snapshots as fast restore points, not backups. Copy at least one per day to another location.

## Sources

- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-introduction
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-understand-storage-hierarchy
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-service-levels
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-resource-limits
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-solution-architectures
- https://learn.microsoft.com/en-us/azure/storage/files/storage-files-netapp-comparison
- https://learn.microsoft.com/en-us/azure/sap/workloads/hana-vm-operations-netapp
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/solutions-windows-virtual-desktop
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/azure-netapp-files-create-volumes
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/dynamic-change-volume-service-level
- https://learn.microsoft.com/en-us/azure/azure-netapp-files/snapshots-introduction
- https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile
