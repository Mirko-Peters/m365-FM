# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure VM Sizes and Disk Types: Choose for Cost and Speed (56 characters) |
| Meta description | How to read Azure VM size names, pick a size family and match the right managed disk type, with limits, billing traps and a worked example. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/` |
| Main keyword | Azure VM sizes and disk types |
| Search intent | Practical decision help: "Which VM size and which disk type should I pick so the workload is fast enough without overpaying?" Audience: Azure admins who deploy and run virtual machines day to day |
| Secondary keywords | Azure VM size naming, Premium SSD v2 vs Premium SSD, Ultra Disk vs Premium SSD v2, Standard SSD vs Standard HDD, Azure OS disk vs data disk, Azure temporary disk, LRS vs ZRS managed disks, resize Azure VM, deallocated VM billing, Azure Spot VM |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,586 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure virtual machine sizes and managed disk types guide choose" and related phrasing. Page one is almost entirely Microsoft: the Learn pages "Sizes for virtual machines in Azure" and "Azure managed disk types", a Learn training unit on VM sizing, the Well-Architected service guides for Azure Disk Storage, and Microsoft Tech Community posts such as "Choosing the right virtual machine on Azure".

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Sizes for virtual machines in Azure" | full list of families and series, naming breakdown | no link to disk choice, no cost or billing traps |
| Learn "Azure managed disk types" | authoritative limits for all five disk types | reference style, no decision order, no VM-level caps in the same view |
| Well-Architected disk guides | cost and reliability checklists | assume you already know the disk types |
| Tech Community explainers | readable, good analogies | often dated (older series, older throughput limits) |

**Gaps this article fills:** No single page connects the VM size you pick with the disk type you can attach, the VM-level performance cap that limits both, and what changing either later costs you in downtime. This article gives a decision order (workload, family, size, OS disk, data disks, redundancy), decodes size names, compares all five disk types with December 2026 limits, lists the billing traps admins hit most (stopped vs deallocated, disk size rounding, Ultra reservation fee) and walks through one worked example. Scale sets, images and dedicated hosts have their own units and are only linked here.

---

# Azure VM Sizes and Disk Types: How to Choose for Cost and Performance

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Pick the VM size from the workload's shape: general purpose (D-family) for balanced work, compute optimized for CPU-bound work, memory optimized (E-family) for databases and caches, and B-family for low, bursty load [2]. Then pick disks separately. Use Premium SSD or Standard SSD for the OS disk, and put application data on data disks: Premium SSD v2 for most performance-sensitive production data, Ultra Disk only for extreme I/O, Standard SSD for light work and Standard HDD only for backup-style data [4][5]. Always check that the VM size itself can deliver the IOPS and throughput the disks promise [4].

> **Key takeaways**
> - A VM size name is a code: family, vCPU count, feature letters (a = AMD, p = Arm, d = local temp disk, s = Premium SSD capable) and version [3].
> - Azure has five managed disk types as of December 2026: Ultra Disk, Premium SSD v2, Premium SSD, Standard SSD and Standard HDD [4].
> - Premium SSD v2 and Ultra Disk let you set capacity, IOPS and throughput separately, but neither can be an OS disk [4].
> - Standard HDD as an OS disk is retiring on September 8, 2028 [4].
> - Resizing a running VM restarts it, and converting a disk type needs a restart too. Plan both for a maintenance window [8][9].
> - "Stopped" inside the guest is still billed for compute. Only "Stopped (deallocated)" stops compute billing; disks keep costing money either way [10].

> **About this unit:** This is unit 7 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It covers one decision: which VM size and which disks. The previous unit covered [Terraform on Azure](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/); the next unit covers [VM Scale Sets and Compute Fleet](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/).

## What you actually buy when you create a VM

A virtual machine in Azure is never one resource. When you create one, Azure also creates or links a virtual network, a network interface, a private IP address and often a public one, a network security group, an OS disk and possibly data disks [1]. These pieces are billed separately. Microsoft lists them in the VM overview: there's no separate cost for NICs or network security groups, the OS disk "is usually 127GiB but is smaller for some images" and is charged at the regular disk rate, and for some images there is an OS license whose cost depends on the number of cores [1]. The OS license cost "can be reduced through the Azure Hybrid Benefit" if you bring eligible licenses [1].

The compute part is charged per hour "based on the virtual machine's size and operating system", and for partial hours "Azure charges only for the minutes used". Storage "is priced and charged separately" [1]. That separation is the reason this unit treats size and disk as two decisions. You can have a cheap VM with an expensive disk, or the other way round, and both can be wrong.

The first video in this unit, "Azure Virtual Machines Simply Explained", introduces VMs as rented computers. For administration, think of a size, a set of disks and a network attachment, each with its own limits and its own line on the bill.

### Quota and capacity are two different checks

Your subscription has vCPU quotas per region; Microsoft states the default as "20 virtual machine total cores per region", raised through a support request [1]. Quota is not capacity: "Even with approved quota, deployment can still fail if there isn't enough capacity in the target region or availability zone" [1]. Keep a second acceptable size in mind for production workloads.

## How to read an Azure VM size name

Azure size names look cryptic until you know the pattern. Microsoft documents it as [3]:

**[Family] + [Subfamily*] + [# of vCPUs] + [Constrained vCPUs*] + [Additive features] + [Accelerator type*] + [Memory capacity*] + [Version]**

Items with an asterisk are optional. The additive feature letters matter most for day-to-day choices [3][2]:

| Letter | Meaning | Why it matters |
|---|---|---|
| a | AMD processor | Often a different price than the Intel series of the same family |
| p | Arm-based processor (Microsoft Cobalt or Ampere Altra) | Your OS image and software must support Arm64 |
| d | Includes local temporary disk | Fast scratch space, but data on it is not persistent |
| s | Compatible with any Premium SSD type | Required for Premium SSD; check this before you pick a disk |
| l | Low memory | Less RAM per vCPU, for CPU-heavy work |
| m | Memory intensive | The most RAM per vCPU in a series |
| i | Isolated size | Runs alone on its hardware type |

If no CPU letter appears, the series uses Intel x86-64 processors [2]. Version numbers such as `_v5` or `_v6` appear only when a series has more than one version [2].

Two examples from Microsoft's naming page [3]:

- **E96bds_v5**: Eb family (memory optimized, with high remote storage performance), 96 vCPUs, d = local temp disk, s = premium storage capable, version 5. Microsoft calls it "a SQL Server preferred option".
- **M8-2ms_v2**: M family, 8 vCPUs, constrained to 2 active vCPUs, m = memory intensive, s = premium storage capable. Constrained sizes exist for software licensed per core, where you want the memory and storage limits of a big VM but fewer licensed cores.

### Size families by workload type

Microsoft groups sizes into six types [2]:

| Type | Example families | Typical workloads |
|---|---|---|
| General purpose | A, B, D, DC | "Testing and development, small to medium databases, and low to medium traffic web servers" |
| Compute optimized | F, FX families | High CPU-to-memory ratio: "medium traffic web servers, network appliances, batch processes, and application servers" |
| Memory optimized | E, Eb, M families | High memory-to-CPU ratio: relational databases, caches, in-memory analytics |
| Storage optimized | L family | High disk throughput and I/O: big data, SQL and NoSQL databases, data warehousing |
| GPU accelerated | NC, ND, NV families | Compute-intensive and graphics-intensive work, virtual desktops |
| FPGA accelerated | NP family | Machine learning inference, video transcoding |

The B-family is listed as "Burstable" [2]. B-series VMs are cheap for workloads that are idle most of the time and spike occasionally. They are a poor choice for steady load, and Microsoft also lists B-series as not supported for Spot VMs [11].

### A practical order for picking a size

1. **Find the bottleneck** (CPU, memory, disk I/O or network) from real metrics.
2. **Pick the type, then the family.** CPU bound: compute optimized. Memory bound: E-family. Balanced: D-family. Spiky and small: B-family.
3. **Pick the feature letters.** You almost always want `s` for production so you can use Premium SSD. Add `d` only if the application can use a temporary disk (tempdb, swap, caches).
4. **Pick the smallest size that fits peak load with headroom.** You can resize later, but each resize of a running VM restarts it [9].
5. **Check the VM's own storage limits.** Every size has a cap on total disk IOPS and throughput. Microsoft's disk guidance says: "To achieve the target IOPS for the disk, ensure that the selected disk IOPS are less than the VM IOPS limit" [4]. A fast disk on a small VM is throttled by the VM.

## The five Azure managed disk types compared

Managed disks are "block-level storage volumes managed by Azure" that you create by choosing a type and size; Azure handles the storage accounts behind them [5]. The comparison below is from Microsoft's disk types page, last updated September 15, 2026 [4]:

| | Ultra Disk | Premium SSD v2 | Premium SSD | Standard SSD | Standard HDD |
|---|---|---|---|---|---|
| Media | SSD | SSD | SSD | SSD | HDD |
| Microsoft's scenario | SAP HANA, top-tier databases | Performance-sensitive production | Production needing low latency | Web servers, light apps, dev/test | Backup, noncritical data |
| Max disk size | 65,536 GiB | 65,536 GiB | 32,767 GiB | 32,767 GiB | 32,767 GiB |
| Max throughput | 10,000 MB/s | 2,000 MB/s | 900 MB/s | 750 MB/s | 500 MB/s |
| Max IOPS | 400,000 | 80,000 | 20,000 | 6,000 | 2,000 (3,000 with performance plus) |
| Usable as OS disk | No | No | Yes | Yes | Yes, retiring September 8, 2028 |

### Premium SSD: fixed tiers, performance tied to size

Premium SSD uses fixed sizes (P1 to P80). Capacity, IOPS and throughput come together. Microsoft's example: "if you create a P50 disk, Azure provisions 4,095-GB storage capacity, 7,500 IOPS, and 250-MB/s throughput" [4]. Premium SSDs aim for single-digit millisecond latency "99.9% of the time" and support disk bursting, which helps during boot and short spikes [4]. They work only with VM sizes that support premium storage (the `s` letter) [4].

The catch is that you often buy capacity you don't need to get the IOPS you do need. That is the problem Premium SSD v2 solves.

### Premium SSD v2: set capacity, IOPS and throughput separately

Premium SSD v2 has no fixed tiers. You set the size from 1 GiB to 64 TiB in 1 GiB steps and set IOPS and throughput on their own [4]. The rules, as of December 2026 [4]:

- Every disk gets **3,000 IOPS and 125 MB/s free** as a baseline.
- Above 6 GiB, maximum IOPS grows by 500 per GiB, up to 80,000. A disk needs at least 160 GiB to reach 80,000 IOPS.
- Throughput can be raised by 0.25 MB/s per provisioned IOPS. **2,000 MB/s** is the ceiling, for disks with 8,000 IOPS or more.
- You can change performance four times in a 24-hour window, without downtime.
- Microsoft describes Premium SSD v2 as offering "higher performance than Premium SSDs while also generally being less costly" [4].

The limits are what decide whether you can use it [4]:

- It **can't be an OS disk** and can't be used with Azure Compute Gallery.
- It **doesn't support host caching**.
- In most regions with availability zones, you can attach it **only to zonal VMs**. A subset of regions supports nonzonal Premium SSD v2 disks with extra limits.
- It uses a 4K sector size by default; 512E is available for software that needs it. Microsoft names Oracle Database before 12.2 as an example of software that does not support 4K native disks.

### Ultra Disk: for the few workloads that need it

Ultra Disk has the highest limits: up to 400,000 IOPS and 10,000 MB/s per disk, with sizes from 4 GiB to 64 TiB [4]. IOPS scale at 1,000 per GiB, so small disks have lower caps (a 64 GiB disk tops out at 64,000 IOPS) [4]. You can change performance at runtime, up to four times in 24 hours, and a change "can take up to an hour" to take effect [4].

Ultra Disks can only be data disks, "can only be created as empty disks", and Microsoft says to pair them with a Premium SSD OS disk [4]. One billing detail surprises people: if you enable Ultra Disk compatibility on a VM without attaching an Ultra Disk, you pay a reservation charge for the dedicated bandwidth [4].

### Standard SSD and Standard HDD

Standard SSD targets "consistent performance at lower IOPS levels" and suits "web servers, low IOPS application servers, lightly used enterprise applications, and non-production workloads" [4]. It meets its limits "99% of the time" and supports bursting [4]. It's a sensible default OS disk for dev/test and low-traffic servers.

Standard HDD suits "latency-tolerant workloads that use large, sequential I/O" and is not for OS disks or transactional databases [4]. Its target is write latency under 10 ms and read latency under 20 ms for most operations, with more variation than SSDs [4]. If you still run OS disks on Standard HDD, plan the move now; that option retires on September 8, 2028 [4].

Both standard types also bill per transaction (256 KiB units for Standard SSD, 16 KiB for Standard HDD, with an hourly cap) [4].

### What the disk video gets right and what changed

The second video in this unit, "Azure Disk Storage Tiers: Choose the Right Disk Type", compares the tiers as vehicles. Its advice to start with Premium SSD v2 and move to Ultra only when monitoring proves the need fits Microsoft's positioning [4]. Check these points:

- **Five types, not four.** The video skips Standard HDD. It still exists, mainly for backup-style data [4].
- **Premium SSD v2 throughput** is quoted at up to 1,000 MB/s. The current maximum is **2,000 MB/s** for disks with 8,000 IOPS or more [4].
- **Premium SSD example.** The video pairs a 4 TB P60 with 20,000 IOPS. A 4 TiB disk is a P50 with 7,500 IOPS and 250 MB/s; a P60 is 8 TiB with 16,000 IOPS and 500 MB/s. 20,000 IOPS is the base only for the largest size, P80 (32 TiB), or with performance plus enabled [4].
- **Standard SSD throughput** is quoted at up to 600 MB/s; the current table shows 750 MB/s [4].
- **Availability and encryption** claims match: managed disks are "designed for 99.999% availability" with three replicas [5], and server-side encryption is always on [7].

## OS disk, data disks and the temporary disk

Every VM has three possible disk roles: OS disk, data disk and temporary disk [5].

**OS disk.** Every VM has exactly one. Its maximum capacity is 4,095 GiB, but many operating systems use MBR partitioning by default, which "limits the usable size to 2 TiB" [5]. Microsoft's advice is to store "only your OS information on the OS disk" and put applications and data on data disks [5]. On Windows the OS disk is drive C [5].

**Data disks.** Data disks hold application data. "The size and type of the virtual machine determines how many data disks you can attach to the VM and the disk types you can use" [5]. Microsoft's VM overview gives the operational reason for separating them: if a VM fails, "you can detach the data disk, and attach it to a new VM" [1].

**Temporary disk.** Most VMs have one, and it "isn't a managed disk" [5]. It's for page files, swap and SQL Server tempdb only. Data on it "might be lost during a maintenance event", when you redeploy the VM or when you stop it; a normal restart keeps it [5]. On Windows it's drive D by default; on Linux it's typically `/dev/disk/azure/resource` [5]. Newer sizes with a `d` in the name use local NVMe temporary disks that "don't count against the IOPS and throughput limits of the VM" [1]. That makes them very fast for scratch data, and just as volatile.

## Redundancy and encryption choices for managed disks

### LRS or ZRS

Managed disks come in two redundancy options [6]:

| | Locally redundant storage (LRS) | Zone-redundant storage (ZRS) |
|---|---|---|
| Copies | Three, in one datacenter | Synchronous across three availability zones |
| Durability | At least 11 nines per year | At least 12 nines per year |
| Write latency | Lower | Higher |
| Protects against | Rack and drive failures | Loss of a whole zone |
| Available for | All disk types | Premium SSD and Standard SSD [8] |

Microsoft's guidance: if your application can't write synchronously to two zones itself (SQL Server Always On is the example) and must meet a zero recovery point objective, ZRS disks are the right choice [6]. Otherwise, LRS plus frequent ZRS snapshots or Azure Site Recovery zone-to-zone recovery can be enough [6]. If the VM fails in a zone outage, you can force-detach a ZRS data disk and attach it to a VM in another zone [6]. Zone resilience for standalone VMs is in preview as of December 2026, requires ZRS disks and is not for production [6]. Availability zones and Site Recovery are covered in detail in [unit 17](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/).

### Encryption

Server-side encryption of managed disks "is always enabled" [7]. You can add customer-managed keys through a disk encryption set. **Encryption at host** extends this so that temporary disks and disk caches are also encrypted [7]. VM sizes of version 5 and later encrypt their temporary disks and ephemeral OS disks automatically [5].

Azure Disk Encryption (ADE), the older in-guest BitLocker or dm-crypt option, "is scheduled for retirement on September 15, 2028" [7]. Microsoft recommends encryption at host for new VMs [7]. If your build standards still require ADE, update them.

## Changing size or disk type later: what it costs you

Both decisions can be changed, but neither is free.

**Resizing a VM.** You can resize a running or deallocated VM. "If the virtual machine is currently running, changing its size will cause it to restart" [9]. If the new size isn't available on the hardware cluster that hosts the VM, you must deallocate first, which "releases any dynamic IP addresses" [9]. In an availability set, a size that isn't available on the current cluster can force you to deallocate all VMs in the set [9]. Treat resizing as a planned change with a maintenance window.

**Converting a disk type.** You can switch between Premium SSD, Standard SSD and Standard HDD. "Because conversion requires a restart of the virtual machine (VM), schedule the migration of your disk during a pre-existing maintenance window" [8]. Limits as of December 2026 [8]:

- You can change a disk's type only twice per day.
- You can convert existing disks to Premium SSD v2, but not an OS disk, and only to the 512 sector size variant.
- You can't migrate to Premium SSD v2 if the disk was created from an Azure Compute Gallery image.
- In most cases you can't switch to or from Ultra Disk directly; you deploy a new disk from a snapshot.

**Changing performance without a type change.** Premium SSD v2 and Ultra Disk let you raise or lower IOPS and throughput without downtime, four times per 24 hours [4]. This is the main operational argument for them: you fix a performance problem with a setting, not a maintenance window.

## Billing traps for VMs and disks

**1. Stopped is not deallocated.** Microsoft's state table is clear. "Stopped" means the VM "is allocated on a host but not running", for example after a shutdown from inside the guest OS, and it's **billed** [10]. "Deallocated" means the VM "has released the lease on the underlying hardware", and compute is **not billed** [10]. In both states, disks and some networking resources continue to incur charges [10]. Shut VMs down from the portal, CLI or automation (deallocate), not from the Start menu.

**2. Disk sizes round up.** Managed disks "are billed according to their provisioned size", and Azure maps that size, rounded up, to the nearest offered disk size [4]. A 513 GiB Premium SSD is billed as the next tier up. Premium SSD v2 and Ultra Disk bill per GiB instead [4].

**3. Snapshots and unattached disks linger.** Snapshots are billed on used data size [4]. They are cheap individually, but many old snapshots and orphaned disks from deleted VMs add up. Microsoft's disk video makes the same point. Review them monthly with Azure Resource Graph or Cost Management.

**4. Paying full price for interruptible work.** Spot VMs use spare capacity "at a significant cost savings", but "there's no SLA for these VMs" and Azure evicts them when it needs the capacity back, with up to 30 seconds of notice through Scheduled Events [11]. The default eviction policy is Deallocate, which keeps the disks (and their cost) [11]. Spot is for batch jobs, dev/test and other work that can be interrupted. Unit 8 covers mixing Spot and regular VMs safely.

**5. Paying pay-as-you-go for 24/7 VMs.** Azure Reservations trade a one-year or three-year commitment for a discount of up to 72%, applied automatically to matching VMs (as of December 2026) [13]. Disk reservations cover Premium SSD P30 to P80 [4].

## Worked example: a line-of-business app server and its SQL Server VM

**Situation.** A finance team runs an internal web application on one Windows VM and SQL Server on another. Current metrics from the on-premises hosts: the web server peaks at 3 vCPUs and 6 GB RAM. SQL Server uses 120 GB RAM, peaks at 12,000 IOPS on data files and 400 MB/s during the nightly batch, and its database is 900 GB. The region has availability zones, and the app must survive a single VM failure within hours, not seconds.

**Web server.**

- Light, steady load during office hours: a **D-family** general purpose size with 4 vCPUs and the `s` letter [2][3]. B-family would fit only a mostly idle server.
- OS disk: **Standard SSD** is acceptable for a low-I/O web server [4]. If the app writes many small files, Premium SSD is the safer default.
- No data disk needed if the app is stateless and stores files in a database or storage account.
- Outside office hours, an automation runbook **deallocates** the VM, so compute is not billed overnight [10].

**SQL Server VM.**

- Workload shape: memory heavy. An **E-family** memory optimized size with enough RAM for 120 GB of buffer pool plus OS overhead [2]. Consider a `d` size so tempdb can live on the local NVMe temporary disk [1][5].
- Check the VM's own disk caps against 12,000 IOPS and 400 MB/s before you choose disks [4].
- OS disk: **Premium SSD**, because Premium SSD v2 and Ultra Disk can't be OS disks [4].
- Data and log disks: **Premium SSD v2**, deployed into the same zone as the zonal VM [4]. One 1 TiB data disk set to 12,000 IOPS and 400 MB/s covers the peak, and the free baseline of 3,000 IOPS and 125 MB/s is included [4]. A comparable Premium SSD setup would need a larger tier or several striped disks to reach 12,000 IOPS, so capacity would be wasted.
- Redundancy: LRS disks plus a backup strategy, because the requirement is hours, not zero data loss. If the requirement changes to zero RPO, use SQL Server Always On across zones or move to ZRS-capable disk types [6].
- If the nightly batch later needs more throughput, raise the Premium SSD v2 setting without downtime [4].

**Result.** A small balanced VM with a standard disk, deallocated at night, and a memory optimized VM with independently tuned data disks. Neither needed Ultra Disk.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Buying a fast disk for a small VM | Disk IOPS throttled by the VM's own cap | Check VM-level storage limits when you choose disks [4] |
| Storing data on the temporary disk | Data lost after maintenance, redeploy or stop | Temporary disk only for swap, page file, tempdb [5] |
| Shutting down from inside the guest | VM shows "Stopped" and compute keeps billing | Deallocate through the portal, CLI or automation [10] |
| Oversizing Premium SSD for IOPS | Paying for unused capacity | Use Premium SSD v2 and set IOPS separately [4] |
| Keeping Standard HDD OS disks | Forced migration before September 8, 2028 | Convert to Standard SSD or Premium SSD now [4][8] |

## Limits and licensing to know (as of December 2026)

- Up to 50,000 managed disks of each type per subscription per region [5]; Premium SSD v2 and Ultra Disk each start with 100 TiB of capacity per region per subscription [4].
- Trusted Launch is the default for new Generation 2 VMs, with secure boot and vTPM enabled [1].
- Two or more VMs across availability zones give a 99.99% connectivity commitment; availability sets give 99.95% [1][12]. Check the current SLA document for the exact conditions.

## FAQ

### What is the difference between Premium SSD and Premium SSD v2?

Premium SSD has fixed sizes where capacity, IOPS and throughput come together. Premium SSD v2 lets you set them separately, from 1 GiB to 64 TiB, with up to 80,000 IOPS and 2,000 MB/s, and you can change performance without downtime. Premium SSD v2 can't be an OS disk, has no host caching and in most zone-enabled regions only attaches to zonal VMs [4].

### When should I use Ultra Disk instead of Premium SSD v2?

Only when a workload needs more than Premium SSD v2 offers: above 80,000 IOPS or 2,000 MB/s per disk, or the lowest possible latency for very transaction-heavy databases such as SAP HANA. Ultra Disk goes up to 400,000 IOPS and 10,000 MB/s [4]. For most databases, Premium SSD v2 is enough.

### Can I change the disk type of an Azure VM without downtime?

Not between Premium SSD, Standard SSD and Standard HDD: the conversion needs a VM restart, and you can do it twice per day [8]. You can change IOPS and throughput of Premium SSD v2 and Ultra Disk without downtime [4].

### Does a stopped Azure VM still cost money?

It depends on the state. "Stopped" (allocated) is billed for compute. "Stopped (deallocated)" is not billed for compute. Disks and some networking keep costing money in both states [10].

### Can I resize an Azure VM while it is running?

Yes, but the VM restarts. If the new size isn't available on the current hardware cluster, deallocate first, which also releases dynamic IP addresses [9].

### Should I use LRS or ZRS managed disks?

LRS has lower write latency. ZRS survives a zone outage. Use ZRS when the application can't replicate across zones itself and needs zero RPO [6].

## Conclusion and next steps

VM size and disk type are separate decisions with separate limits and separate bills. Read the size name to narrow the family, size from measured peaks, and then choose disks by role: Premium SSD or Standard SSD for the OS, Premium SSD v2 for most production data, Ultra Disk only for proven extreme I/O. Check the VM's own storage cap, keep data off the temporary disk, and deallocate idle VMs.

Your next steps:

1. List your production VMs and their disk types. Flag Standard HDD OS disks (retiring 2028) and Azure Disk Encryption (retiring 2028).
2. Compare each VM's measured peak with its size and disk caps. Look for oversized VMs and Premium SSDs bought only for IOPS.
3. Find VMs in "Stopped" (allocated) state and orphaned disks or old snapshots.
4. For one database VM, test Premium SSD v2 for the data disks in a zonal deployment.

Continue with [unit 8 on VM Scale Sets and Compute Fleet](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/), where single VMs become groups that scale automatically. Golden images and dedicated hosts follow in [unit 9](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/), and protecting VM disks is part of [unit 18 on Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/). Related m365.fm pages: the episodes [Azure Virtual Machines Simply Explained](https://www.m365.fm/azure-virtual-machines-simply-explained/) and [Azure Disk Storage Simply Explained](https://www.m365.fm/azure-disk-storage-simply-explained/), and glossary entries for [Azure Virtual Machines](https://www.m365.fm/entity/azure-virtual-machines/), [Azure Disk Storage](https://www.m365.fm/entity/azure-disk-storage/), [Azure Spot Virtual Machines](https://www.m365.fm/entity/azure-spot-virtual-machines/) and [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session, read as the Microsoft Learn source file in the public MicrosoftDocs/azure-compute-docs repository on GitHub, which is published at the URL given. "Last updated" is the page's ms.date.

1. Overview of virtual machines in Azure (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/overview (S)
2. Sizes for virtual machines in Azure (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/overview (S)
3. Azure virtual machine sizes naming conventions (last updated May 1, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/vm-naming-conventions (S)
4. Azure managed disk types, including Premium SSD v2 limitations (last updated September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types (S)
5. Azure managed disks overview (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview (S)
6. Redundancy options for managed disks (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/disks-redundancy (S)
7. Overview of managed disk encryption options (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/disk-encryption-overview (S)
8. Change the disk type of an Azure managed disk (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/disks-convert-types (S)
9. Change the size of a virtual machine (last updated November 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/resize-vm (S)
10. States and billing status of Azure Virtual Machines (last updated October 31, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing (S)
11. Azure Spot Virtual Machines (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/spot-vms (S)
12. Availability options for Azure Virtual Machines (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/availability (S)
13. What are Azure Reservations? (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations (S; read from the MicrosoftDocs/azure-docs repository)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "Determine virtual machine sizing", Azure Well-Architected service guide for Azure Disk Storage and its cost optimization page, Microsoft Tech Community "Choosing the right virtual machine on Azure" and "Understanding Microsoft Azure virtual machine sizes".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 7 "Virtual machines and disks". Videos: 9ju1K6lSe5c "Azure Virtual Machines Simply Explained" (14:20; no English summary and no German transcript in the repo, only the title was available, so the article describes it only in general terms) and nOcg5GvGlbs "Azure Disk Storage Tiers: Choose the Right Disk Type" (11:45; English summary and German transcript read).
- Video corrections flagged in text: four tiers instead of five (Standard HDD missing); Premium SSD v2 max throughput 1,000 MB/s (now 2,000 MB/s); "P60 4 TB 20,000 IOPS" (P50 = 4 TiB, 7,500 IOPS; P60 = 8 TiB, 16,000 IOPS; 20,000 base only at P80 or with performance plus, from the Learn size table, Round A); Standard SSD 600 MB/s (now 750 MB/s). "Premium SSD v2 covers 95% of cases" is the video's opinion and not repeated.
- Boundaries: scale sets, Spot mixing and Compute Fleet are unit 8; images, Compute Gallery and dedicated hosts are unit 9; backup is unit 18; zones and Site Recovery are unit 17. They are only linked.
- Not from a source: the decision order for sizes, the worked example (illustrative numbers), the common mistakes table. The single-instance VM SLA was not used because the SLA document could not be opened from Microsoft's global site in this session; only the 99.99% (zones) and 99.95% (availability sets) figures from Learn are given.
- Volatile: disk limits (Premium SSD v2 throughput changed since the video), retirement dates, default quota, preview status of zone resilience, size families. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript and English summary of nOcg5GvGlbs, the title of 9ju1K6lSe5c and 12 Microsoft Learn sources opened today (source files on GitHub, because no pre-written source article exists for this course).
- Internal links: course page (3x), units 6, 8, 9, 17, 18 (slugs from `artikel-slugs.txt`); episodes azure-virtual-machines-simply-explained (`data/episode_slugs.json`) and azure-disk-storage-simply-explained (`data/sidebar_related.json`); entities azure-virtual-machines, azure-disk-storage, azure-spot-virtual-machines, azure-hybrid-benefit, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,548.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Verified against current Learn source files: disk comparison table (Premium SSD v2 2,000 MB/s at 8,000+ IOPS, Standard SSD 750 MB/s and 6,000 IOPS at E80, Ultra 400,000/10,000), Premium SSD v2 rules and limits, Ultra Disk rules and reservation fee, HDD OS retirement (September 8, 2028), ADE retirement (September 15, 2028), ZRS only for Premium SSD and Standard SSD, conversion limits, resize, billing states, Spot (B-series unsupported, 30 s), quota and NVMe temp disk statements.
- Corrected the P60 video note: P50 = 4 TiB/7,500 IOPS, P60 = 8 TiB/16,000 IOPS/500 MB/s; 20,000 IOPS base only at P80 or with performance plus. Disk reservations narrowed to P30 to P80.
- Word count (`wc -w`, H1 to end of conclusion): 4,573.

### Round B: critic/SEO/expert 2026-12-08

- Search intent (size plus disk choice) answered before the first H2; meta title 56, description 139 characters; 6 FAQ; course page linked 2x; prev (unit 6) and next (unit 8) links correct.
- Expert addition: billing trap 5, Azure Reservations for 24/7 VMs (one or three years, up to 72% as of December 2026) [13], read today from the Learn source file on GitHub; replaces the loose disk reservation sentence.
- Ultra Disk OS disk wording aligned with [4] ("use Premium SSD as OS disk"); removed a redundant temporary disk sentence.
- Overlap with unit 8: Spot only briefly, mixing left to unit 8.
- Word count (`wc -w`, H1 to end of conclusion): 4,586 (close to the 4,600 ceiling; don't add without trimming).
