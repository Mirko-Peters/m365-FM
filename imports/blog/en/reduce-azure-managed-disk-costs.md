---
title: "Reduce Azure Managed Disk Costs: 7 Checks That Cut the Bill"
summary: "Reduce Azure managed disk costs by deleting unattached disks, right-sizing tiers and using Premium SSD v2, reservations and incremental snapshots."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-disk-storage, cloud-cost-optimization, azure-virtual-machines, azure-reservations, microsoft-cost-management]
video: 5ht5tVobduw
video_title: "Azure Managed Disks Explained: Choosing the Right Storage Type"
video_date: 2026-12-10
keypoints:
  - "Azure bills a managed disk for its provisioned size, rounded up to the nearest offered size, not for the data written to it."
  - "Unless a disk's delete option is set to delete it with the VM, deleting a VM leaves the disk behind, and you keep paying for it until you delete it."
  - "A VM in the Stopped (deallocated) state is not billed for compute, but its managed disks keep incurring charges."
  - "Premium SSD performance tiers can be raised without changing disk size, and a tier can be downgraded only once every 12 hours."
  - "Premium SSD v2 sets capacity, IOPS and throughput separately and includes a free baseline of 3,000 IOPS and 125 MB/s."
  - "Disk reservations cover Premium SSD P30 to P80 for up to one year; Premium SSD v2, Ultra Disk and Standard disks are not eligible."
  - "Incremental snapshots are stored on Standard HDD and billed only for the changes since the previous snapshot."
faq:
  - q: "Does a stopped Azure VM still cost money for its disks?"
    a: "Yes. Microsoft Learn says a VM in the Stopped (deallocated) state is not billed for compute, but disks and networking keep incurring charges. A VM that is only stopped from inside the OS stays allocated and is still billed for compute as well."
  - q: "Does enabling Ultra Disk on a VM cost money without an Ultra Disk attached?"
    a: "Yes. The Microsoft Learn disk types page says a VM with Ultra Disk capability enabled but no Ultra Disk attached incurs a reservation charge per vCPU provisioned on the VM. The charge doesn't apply once an Ultra Disk is attached. Turn the capability off on VMs that don't use Ultra Disks. Learn says you must stop the VM to enable the capability, so plan a maintenance window before you change it."
  - q: "Is on-demand bursting cheaper than a bigger Premium SSD?"
    a: "It depends on how often you burst. On-demand bursting has an hourly enablement fee that applies until you disable it, plus charges for I/O above the provisioned target. For short, rare spikes it can beat a permanent upgrade; for daily sustained load, a higher performance tier is usually simpler."
  - q: "Do empty managed disks cost anything?"
    a: "An empty managed disk only stores metadata until it is first attached to a VM or a VHD is uploaded. Microsoft Learn says an unused empty disk doesn't incur disk storage charges. Billing starts once storage is allocated."
  - q: "How often can I change the disk type to save costs?"
    a: "Microsoft Learn says you can change a managed disk's type only twice per day, and the conversion requires a VM restart. Plan type changes, for example Premium SSD to Standard SSD, for a maintenance window."
---

To reduce Azure managed disk costs, stop paying for capacity and performance you don't use: delete unattached disks, match each disk's tier to its real IOPS need, move suitable data disks to Premium SSD v2 or Standard SSD, reserve stable Premium SSD capacity and use incremental snapshots. Most savings come from how Azure bills disks, not from discounts.

## 7 checks to reduce Azure managed disk costs

| # | Check | What to do |
|---|---|---|
| 1 | Unattached disks | Find disks whose `ManagedBy` property is null, then delete them |
| 2 | Delete option | Set disks to be deleted with the VM |
| 3 | Deallocated VMs | Disks are still billed while the VM is deallocated |
| 4 | Disk type | Premium SSD v2 or Standard SSD for data disks |
| 5 | Performance tier and bursting | Buy IOPS without buying capacity |
| 6 | Reservations | Stable Premium SSD, P30 or larger |
| 7 | Snapshots and redundancy | Incremental snapshots, ZRS only where needed |

## How does Azure bill managed disks?

Azure bills a managed disk for its provisioned size, not for the data on it. Microsoft Learn says the provisioned size is rounded up to the nearest offered disk size, so a 200 GiB Standard SSD is billed as E15 (256 GiB).

Billing is prorated hourly from the monthly price. Premium SSD, Standard SSD and Standard HDD are billed at the offered disk size the disk maps to (P, E and S sizes). Standard SSD and Standard HDD also charge for transactions, with an hourly per-disk limit after which further transactions that hour are free. Premium SSD v2 and Ultra Disk work differently: you pay per GiB of capacity plus provisioned IOPS and throughput.

- **Deallocated VMs still cost money.** A VM in the Stopped (deallocated) state is not billed for compute, but its disks keep incurring charges.
- **Deleted VMs can leave disks behind.** Unless a disk is set to be deleted with the VM, it remains after the VM is deleted, and you keep paying for it.

For the full VM cost picture, see [what an Azure virtual machine is and how it is billed](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-azure-virtual-machine/).

## How do you find and delete unattached Azure disks?

An unattached managed disk has a null `ManagedBy` property. Microsoft Learn provides a script that lists these disks with `az disk list --query '[?managedBy==`null`].[id]' -o tsv`.

The sample script has a `deleteUnattachedDisks` variable. Run it with the value `0` first to only list the disks, review the list, then run it with `1` to delete them. Tag disks with an owner and a "keep until" date first, because some detached disks are deliberate.

To stop the problem at the source, set the disk delete option when you create a VM. In the portal, a new OS disk defaults to **Delete with VM**, and for new data disks you choose whether they are deleted with the VM. In templates, the property is `deleteOption`.

## Which Azure disk type is cheapest for your workload?

The cheapest disk is the one whose performance model fits the workload.

| Disk type | How performance is bought | Main cost lever |
|---|---|---|
| Ultra Disk | Capacity, IOPS and throughput set separately | Lower provisioned IOPS and MB/s when load drops |
| Premium SSD v2 | Capacity, IOPS and throughput set separately, 3,000 IOPS and 125 MB/s included | Small capacity with exactly the IOPS you need |
| Premium SSD | Tied to size (P tier) | Performance tiers, bursting, reservations P30 to P80 |
| Standard SSD | Tied to size (E tier) plus transactions | Web servers, lightly used apps and non-production workloads |
| Standard HDD | Tied to size (S tier) plus transactions | Latency-tolerant workloads with large, sequential I/O |

Premium SSD v2 is the main fix for overprovisioning. With Premium SSD, more IOPS means a bigger disk. With Premium SSD v2, IOPS above the free 3,000 and throughput above 125 MB/s increase the price, but capacity stays where you set it. Learn says it generally costs less than Premium SSD and can provide the best price performance for most general-purpose workloads. You can adjust its performance four times in 24 hours.

Limits to check first: Premium SSD v2 and Ultra Disk can't be OS disks and don't support ZRS. Converting a disk requires a VM restart, you can change disk type only twice per day, and you can't directly switch from Premium SSD v2 to another type.

Also note: On September 8, 2028, Microsoft will retire the ability to use Standard HDD as an OS disk. Don't plan new OS disk savings around it.

## Should you change the performance tier or the disk size?

Change the performance tier when a Premium SSD needs more IOPS for days or weeks but not more space. The tier sets IOPS and throughput, and the disk is billed at the chosen tier until you change it back.

Example from Learn: a 128 GiB disk has a P10 baseline (500 IOPS, 100 MB/s) and can be raised to P50 (7,500 IOPS, 250 MB/s). Most tier changes need no downtime; shared disks are an exception. Restrictions: you can't go below the baseline tier, and a downgrade is possible only once every 12 hours.

For short spikes, bursting is often enough. Credit-based bursting has no extra cost and is available on Premium SSD P20 and smaller and Standard SSD E30 and smaller, for up to 30 minutes at the maximum burst rate. On-demand bursting is for Premium SSD larger than 512 GiB and adds an hourly enablement fee plus transaction charges.

Raise the tier for planned, multi-day load such as month-end close, use credit bursting for short peaks, and buy a bigger disk only when you need the capacity.

## Are Azure disk reservations worth it?

Disk reservations are worth it for stable Premium SSD disks of P30 (1,024 GiB) or larger that will run for a year. The reservation term is up to one year, discounts apply hourly, and unused reserved capacity doesn't carry over.

Not eligible: Premium SSD v2, Ultra Disk, Standard SSD, Standard HDD, unmanaged disks and Premium SSD smaller than P30. A reservation is per SKU, so a P40 reservation can't pay for two P30 disks. Reservations don't renew automatically. See [Azure reservations](https://www.m365.fm/entity/azure-reservations/) for the wider model.

## How do snapshots and redundancy affect disk costs?

Snapshots are billed by used size, and incremental snapshots are the cheaper option. They are stored on Standard HDD and contain only the differences since the last snapshot. LRS and ZRS snapshot pricing is the same.

For the disk itself, ZRS is supported only on Premium SSD and Standard SSD, is priced separately from LRS on the managed disks pricing page and has higher write latency than LRS. My rule of thumb: use LRS for dev/test and rebuildable workloads, and spend ZRS budget on production disks that must survive a zone failure.

Track all of this in [Microsoft Cost Management](https://www.m365.fm/entity/microsoft-cost-management/) with budgets per resource group, so an orphaned disk shows up as a trend instead of a surprise.

## Sources

- https://learn.microsoft.com/en-us/azure/well-architected/service-guides/azure-disks-cost-optimization
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-understand-billing
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types
- https://learn.microsoft.com/en-us/azure/virtual-machines/linux/find-unattached-disks
- https://learn.microsoft.com/en-us/azure/virtual-machines/delete
- https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-change-performance
- https://learn.microsoft.com/en-us/azure/virtual-machines/disk-bursting
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-deploy-premium-v2
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-convert-types
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-reserved-capacity
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-redundancy
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-enable-ultra-ssd
