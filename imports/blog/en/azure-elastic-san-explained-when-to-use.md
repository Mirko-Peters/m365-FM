---
title: "Azure Elastic SAN: What It Is and When to Use It"
summary: "Azure Elastic SAN is a shared pool of block storage that workloads reach over iSCSI. Use it when many workloads peak at different times, not for one server."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [azure-elastic-san, azure-disk-storage, azure-virtual-machines, azure-vmware-solution, azure-kubernetes-service, sql-server]
video: KUzMeelHCh0
video_title: "Azure Elastic SAN Simply Explained"
video_date: 2026-12-05
keypoints:
  - "Azure Elastic SAN is a managed storage area network whose volumes share one pool of capacity, IOPS and throughput."
  - "Each TiB of base capacity adds 5,000 IOPS and 200 MB/s to the SAN; additional capacity adds space but no performance."
  - "A single volume reaches at most 80,000 IOPS and 1,280 MB/s, and needs about 107 GiB to reach that IOPS limit."
  - "Elastic SAN traffic uses the VM's network bandwidth, so the VM's disk throughput limits don't apply to it."
  - "Microsoft says Elastic SAN is not typically appropriate for a single SQL Server workload."
  - "The generally available Elastic SAN doesn't support encryption in transit or soft delete, and deleting a volume also deletes its snapshots."
  - "Elastic SAN Next Generation is a separate preview with direct attach and higher limits, but without zone-redundant storage."
faq:
  - q: "Can several VMs use the same Elastic SAN volume?"
    a: "Yes, but only with a cluster manager such as Windows Server Failover Cluster or Pacemaker that handles write locking. A shared volume supports up to 128 sessions. At 32 sessions per client, four clients use them all."
  - q: "Can I shrink an Elastic SAN after creating it?"
    a: "You can reduce the size of the SAN if your volumes don't use the extra capacity. You can't reduce the size of a volume, so start small and grow it. An autoscale policy only scales up, and you must disable it before you reduce the SAN manually."
  - q: "Does Elastic SAN autoscale add performance?"
    a: "No. Autoscale adds only additional capacity, in steps of at least 1 TiB, so IOPS and throughput stay the same. If the pool runs out of performance, increase the base capacity yourself."
  - q: "Can Azure Backup protect Elastic SAN volumes?"
    a: "Yes, within limits. The support matrix lists volumes up to 16 TB with daily or weekly backups, but no hourly backups. You can only restore to an alternate location, and vault-tier features such as immutability aren't supported."
  - q: "Is Elastic SAN the same as Azure Files?"
    a: "No. Elastic SAN provides block volumes that a server formats and uses like a disk. It has no managed file system that clients could reach over SMB or NFS. If people or applications need a shared folder, use Azure Files or Azure NetApp Files."
---

Azure Elastic SAN is a managed storage area network: one pool of block storage whose volumes connect to virtual machines, Azure VMware Solution and Kubernetes over iSCSI. Use it when many I/O-heavy workloads peak at different times. For a single server or one database, managed disks are usually the better choice.

## What is Azure Elastic SAN?

Azure Elastic SAN is block storage that you buy as a pool and divide into volumes. A server sees each volume as a disk, but the data travels over the network through iSCSI, a protocol that carries storage commands over IP.

The service has three layers:

- **Elastic SAN:** the billed resource. Here you set redundancy, base capacity and additional capacity. Base capacity determines total performance.
- **Volume group:** the management and access layer. Volumes inherit its settings, such as virtual network rules.
- **Volume:** the storage a workload mounts, from 1 GiB to 64 TiB.

A shared pool doesn't mean shared data. The volumes stay separate and share only capacity and performance.

## Azure Elastic SAN vs. managed disks: when should you use which?

Use Elastic SAN when you can consolidate several demanding workloads whose peaks don't overlap. Use [managed disks](https://www.m365.fm/entity/azure-disk-storage/) when a workload stands alone or needs its own guaranteed performance.

| Your situation | My recommendation | Why |
|---|---|---|
| One VM with a modest data disk | Managed disk | No iSCSI setup and no pool to manage |
| One SQL Server that needs high IOPS | Premium SSD v2 or Ultra Disk | IOPS are set separately from capacity |
| Many SQL Servers with different peak times | Elastic SAN | Volumes share one performance budget |
| VM hits its disk throughput limit, network has room | Test Elastic SAN | iSCSI traffic uses network bandwidth |
| Azure VMware Solution needs storage, not hosts | Elastic SAN | Volumes attach as external datastores |
| Workload needs strict performance isolation | Managed disk | Other volumes can't use up its share |
| Policy requires encryption in transit for storage | Not Elastic SAN over iSCSI | The feature isn't supported |

Needing shared storage for a failover cluster doesn't settle the choice. Elastic SAN volumes can be shared between cluster nodes, but so can Ultra Disks, Premium SSD v2, Premium SSD and Standard SSD.

Microsoft is direct about the most common misfit: because reaching the desired performance often means overprovisioning capacity, Elastic SAN is "not typically appropriate" for single SQL Server workloads. If your aim is a lower bill for existing disks, first work through these [checks to reduce managed disk costs](https://www.m365.fm/community/u/mirko-p/blog/reduce-azure-managed-disk-costs/).

## How does Azure Elastic SAN performance work?

Base capacity buys performance, and additional capacity buys only space at a lower price per TiB. Every TiB of base capacity adds 5,000 IOPS and 200 MB/s to the pool.

Three limits apply at once, and the lowest one determines what a workload gets:

| Level | Limit |
|---|---|
| SAN | 5,000 IOPS and 200 MB/s per base TiB |
| Volume | 750 IOPS and 60 MB/s per GiB, up to 80,000 IOPS and 1,280 MB/s |
| VM | Network bandwidth of the VM size |

The volume limit is easy to satisfy: 107 GiB is enough for 80,000 IOPS. (One Microsoft page says 106 GiB, but at 750 IOPS per GiB that gives only 79,500.) The SAN needs 16 TiB of base capacity to deliver that figure. A small SAN with one fast volume is therefore limited by the pool.

The VM limit is where Elastic SAN can help. Microsoft's example is a Standard_E32ds_v5, capped at 865 MB/s for disk throughput but able to reach 2,000 MB/s over the network. Storage traffic then competes with the VM's other network traffic, so add the two together when you choose a VM size.

## How do you size an Elastic SAN?

Size the base capacity for the highest combined peak, not for the sum of the individual peaks. Then cover the remaining space with additional capacity.

Take three databases that each peak at 12,000 IOPS and otherwise use 1,000. This is a calculated example, not a benchmark:

- **Peaks never overlap:** 12,000 + 1,000 + 1,000 = 14,000 IOPS. Three base TiB provide 15,000.
- **All peaks overlap:** 36,000 IOPS. You need eight base TiB, and the pooling advantage is gone.

Check throughput the same way, since three base TiB provide only 600 MB/s. Microsoft advises tracking combined maximum IOPS and throughput over a day, week or quarter.

My rule of thumb: include month-end processing and the backup window in the measurement. That is often when supposedly different peak times turn out to overlap.

## What are the limits of Azure Elastic SAN?

Azure Elastic SAN has no guaranteed performance per volume, no encryption in transit and a regional performance ceiling. Check these limits before you design:

- **No reserved share.** When volumes ask for more than the SAN has, they are throttled. Microsoft's performance page describes this as first come, first served, while its planning page describes an even split. Don't count on a guaranteed minimum per volume.
- **No encryption in transit.** Data is encrypted at rest, but the iSCSI connection isn't. CHAP, the usual iSCSI authentication method, isn't supported either, so network access rules matter more. My recommendation: use [private endpoints](https://www.m365.fm/community/u/mirko-p/blog/azure-private-link-explained-private-endpoints/) and disable public network access.
- **Snapshots are not backups.** They consume SAN capacity and disappear with the source volume. Export them to managed disk snapshots or use Azure Backup.
- **Regional ceilings.** With locally redundant storage (LRS), a SAN reaches 2,000,000 IOPS in larger regions and 500,000 in others. With zone-redundant storage (ZRS), the ceiling is 500,000 IOPS.
- **Session limits.** Microsoft recommends 32 iSCSI sessions per volume for maximum performance. The Windows initiator stops at 256, so beyond eight volumes on a Windows VM you must reduce the sessions per volume.

## Does Elastic SAN work with Azure VMware Solution and AKS?

Yes, both are supported, but each has its own rules.

**Azure VMware Solution:** Create the SAN with at least 16 TiB of base capacity, in the same region and availability zone as the private cloud. Set up all private endpoints before you attach the datastore, and disable CRC protection (a data integrity check) on the volume group.

**Azure Kubernetes Service:** Azure Container Storage 2.x provisions Elastic SAN volumes through the `san.csi.azure.com` driver. It can't expand the SAN itself; you do that in the portal or with the Azure CLI. The endpoint type of a volume group can't be changed later, so choose between private and service endpoints before you create it.

## Should you wait for Elastic SAN Next Generation?

Not for production you need now: Microsoft's documentation still labels Elastic SAN Next Generation as a preview. It adds direct attach as an alternative to iSCSI and a Business Critical tier with up to 400,000 IOPS per volume.

The preview supports only LRS, not ZRS. My recommendation: test it if you need latency below a millisecond, and plan current projects on the generally available service or on Ultra Disk.

## Sources

- [Introduction to Azure Elastic SAN (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-introduction)
- [Plan for an Azure Elastic SAN deployment (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-planning)
- [Elastic SAN scalability and performance targets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-scale-targets)
- [Elastic SAN and virtual machine performance (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-performance)
- [Elastic SAN best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-best-practices)
- [Elastic SAN networking concepts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-networking-concepts)
- [Resize an Elastic SAN (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-expand)
- [Elastic SAN volume snapshots (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-snapshots)
- [Use clustered applications on Elastic SAN (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/elastic-san-shared-volumes)
- [Plan for Elastic SAN Next Generation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/elastic-san/next-generation-planning)
- [Configure Elastic SAN for SQL Server on Azure VMs (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-sql/virtual-machines/windows/storage-configuration-azure-elastic-san?view=azuresql)
- [Use Elastic SAN with Azure VMware Solution (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-vmware/configure-azure-elastic-san)
- [Use Azure Container Storage with Elastic SAN (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/container-storage/use-container-storage-with-elastic-san)
- [Elastic SAN backup support matrix (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/backup/azure-elastic-san-backup-support-matrix)
- [Azure managed disk types (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types)
- [Share an Azure managed disk (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/disks-shared)
- [Azure Elastic SAN is now generally available (Microsoft Azure Blog)](https://azure.microsoft.com/blog/azure-elastic-san-efficiently-migrates-san-to-the-cloud-now-generally-available/)
