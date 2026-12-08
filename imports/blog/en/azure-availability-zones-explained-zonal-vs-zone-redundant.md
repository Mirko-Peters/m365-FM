---
title: "Azure Availability Zones Explained: Zonal vs Zone-Redundant"
summary: "Azure availability zones are separate datacenter groups in one region with their own power, cooling and network. Learn zonal vs zone-redundant and their limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [availability-zones, availability-sets, azure-region-pairs, azure-virtual-machines, azure-load-balancer, azure-storage-redundancy]
video: x9ZylBqdQos
video_title: "Azure Availability Zones Explained: The Complete Beginner's Guide"
video_date: 2026-11-26
keypoints:
  - "An Azure availability zone is a logical group of one or more physically separate datacenters in a region with independent power, cooling and networking."
  - "Regions that support availability zones have at least three zones; Microsoft's region list shows East US 2 with four."
  - "Zones are typically several kilometers apart, usually within 100 kilometers, with a target round-trip latency under about 2 milliseconds."
  - "A zone-redundant resource is spread across zones by the service; a zonal resource lives in one zone you pick and does not survive that zone's outage on its own."
  - "Zone numbers are logical: each subscription maps physical zones to logical zones, so zone 1 in two subscriptions can be different datacenters."
  - "Azure doesn't charge for data transfer between availability zones in the same region, with private or public IP addresses."
  - "Availability zones don't protect against a full-region outage, so mission-critical workloads need multiple zones and multiple regions."
faq:
  - q: "How do I find out which physical zone my logical zone 1 is?"
    a: "Each subscription gets its own mapping of physical to logical zones when it is created. You can read the mapping with the Azure CLI command az account list-locations, Azure PowerShell or the Azure Resource Manager APIs. Check it before you assume that resources in two subscriptions share a datacenter."
  - q: "Is a VM that I don't assign to a zone safe from a zone outage?"
    a: "No. A VM without a zone setting is nonzonal, also called regional. Azure can place it in any zone of the region, and if that zone fails, the VM can go down. Microsoft also doesn't notify you automatically when a zone is down, so set up Resource Health or Service Health alerts."
  - q: "Should I still use availability sets?"
    a: "Use them where your region offers no availability zones or when you need the lowest VM-to-VM latency. Microsoft rates availability zones as the most reliable option. A datacenter-level network outage can still hit several fault domains in a set. For new VM groups Microsoft recommends Virtual Machine Scale Sets with flexible orchestration."
  - q: "Does a region pair replace availability zones?"
    a: "No. A region pair gives you a staggered update order and recovery priority in a geography-wide outage, and geo-redundant storage replicates to the pair. Microsoft states that deploying to a paired region doesn't by itself give you high availability, disaster recovery or failover. Many newer regions have no pair and rely on zones instead."
  - q: "Do all Azure services support availability zones in every tier?"
    a: "No. Zone support depends on the service, the region and often the tier or SKU. Some services are zone-redundant automatically in supported regions, others need configuration. Check the service's reliability guide on Microsoft Learn before you design around zones."
---

Azure availability zones are separate groups of datacenters inside one Azure region, each with its own power, cooling and networking. If one zone fails, the other zones keep running. They only protect your app if you deploy across them: a resource placed in one zone, or left without a zone setting, can still go down with that zone.

Azure doesn't spread your resources across zones for you unless the service is zone-redundant. This guide explains how zones fit into regions, the difference between zonal and zone-redundant resources, and what zones don't cover.

## What are Azure availability zones?

An Azure availability zone is a logical grouping of one or more physically separate datacenters within an Azure region. A single datacenter can't offer this protection on its own, because everything inside it shares power, cooling and network equipment.

Key facts about Azure regions and zones, according to Microsoft Learn:

- **Regions:** Azure provides over 70 regions. Each region sits in a geography, which is a data residency boundary such as the United States or Europe. Each geography has at least one region with availability zones.
- **Zones per region:** Regions that support zones have at least three. Microsoft's region list shows East US 2 with four.
- **Distance:** Zones are typically several kilometers apart and usually within 100 kilometers of each other.
- **Latency:** Microsoft aims for inter-zone round-trip latency under about 2 milliseconds. That is a network target, not a guarantee for your protocol, so test latency-sensitive workloads.
- **Maintenance:** Microsoft aims to roll out updates to one zone at a time in each region. Your workload only benefits if it already runs in more than one zone.

Zones also absorb smaller failures. A failed server rack or cluster inside one zone doesn't affect the copies running in the other zones.

## Zonal vs zone-redundant: what's the difference?

In Azure, a zone-redundant resource is spread across multiple availability zones by the service itself. A zonal resource is pinned to the one zone you choose. Azure places a nonzonal (regional) resource in any zone, and you don't choose which one.

| Deployment type | Who picks the zone | Survives one zone outage? | Who handles failover | Typical example |
|---|---|---|---|---|
| Zone-redundant | Microsoft (usually) | Yes | Microsoft | Zone-redundant storage (ZRS) |
| Zonal, one instance | You | No | You | A single VM pinned to zone 1 |
| Zonal, instances in several zones | You | Yes, if you build it | You (replication, routing, failover) | Two or more VMs in different zones behind a load balancer |
| Nonzonal (regional) | Azure | Not guaranteed | No zone-level failover | A VM created without a zone setting |

Microsoft calls a resource **zone-resilient** when it is zone-redundant, or when you run multiple zonal instances in different zones. A resource is resilient to a zone failure as long as it uses two or more zones.

Zonal deployment still has a purpose. Microsoft's Well-Architected guidance notes that a zonal approach reduces the latency between your components. By itself, though, it doesn't increase the resiliency of your solution.

My rule of thumb: for every resource in a production design, write down which of the four rows it belongs to. Anything in the last row is a gap you haven't decided about yet.

## Why does "zone 1" mean different things in different subscriptions?

Azure maps physical zones to logical zones per subscription, and the mapping is assigned when the subscription is created. Physical zone 1 can be logical zone 2 in one subscription and logical zone 3 in another.

So two teams that both deploy to "zone 1" can land in different datacenters. If your design depends on two subscriptions sharing or avoiding a datacenter, check the mapping with `az account list-locations` (the `availabilityZoneMappings` property), Azure PowerShell or the Resource Manager APIs.

## How do Azure availability zones compare with availability sets?

An [availability set](https://www.m365.fm/entity/availability-sets/) is a logical grouping of VMs spread across up to 3 fault domains and up to 20 update domains. A fault domain is a group of VMs that share a common power source and network switch. An update domain is a group of VMs and underlying hardware that can be restarted at the same time.

Microsoft Learn states that two or more VMs in an availability set meet the 99.95% Azure SLA, and that availability sets cost nothing extra; you pay for the VMs. Microsoft also says availability zones have the highest reliability. Availability sets remain exposed to datacenter-level failures, such as a network outage that hits several fault domains at once. In return, VMs in a set have lower VM-to-VM latency than VMs spread across zones.

For new groups of VMs, Microsoft recommends Virtual Machine Scale Sets with flexible orchestration, which can also spread VMs across zones.

Microsoft's Well-Architected guidance adds that many Azure services offer higher SLAs in zone-redundant or multi-region configurations. For the exact percentage of a single VM or of VMs across zones, check the official SLA document for Virtual Machines.

## What don't availability zones protect against?

Zones don't protect against a full-region outage, and they don't protect against bugs in your code or deleted data.

- **Region outage:** Mission-critical workloads should use multiple zones and multiple regions. Microsoft's Well-Architected guidance says this applies even when all users are in one place.
- **Data loss:** Redundancy keeps you running. Backups let you restore data that was deleted or corrupted. You need both.
- **Detection:** Microsoft doesn't automatically notify you when a zone is down. Set up Azure Resource Health and Azure Service Health alerts so your monitoring notices.

The [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/) treats this as a reliability decision you make per workload, not a platform default.

## Do region pairs replace availability zones?

No. Microsoft pairs some regions with another region, almost always in the same geography. A [region pair](https://www.m365.fm/entity/azure-region-pairs/) gives you staggered planned updates and recovery priority in a geography-wide outage. Geo-redundant storage (GRS) also replicates data to the paired region.

Microsoft states that deploying to a paired region doesn't by itself provide high availability, disaster recovery or failover. Microsoft performs managed failover of geo-redundant storage only in catastrophic situations and after repeated failed recovery attempts. Many newer regions, such as Italy North, Spain Central and Mexico Central, have no pair and rely on zones as their main redundancy. For a worked multi-region design, see [designing a multi-region Azure Virtual Desktop deployment](https://www.m365.fm/community/u/mirko-p/blog/designing-a-multi-region-azure-virtual-desktop-deployment/).

## When should you use Azure availability zones?

Use availability zones for every production workload in a region that supports them. Microsoft's Well-Architected guidance calls a zone-redundant deployment the best balance of trade-offs for many production workloads.

The cost sits in the copies, not in the zones. Azure doesn't charge for data transfer between zones in the same region. Running two or three instances of a zonal resource means paying for each instance. Zone support can depend on the service, the region and the tier or SKU, so check each service's reliability guide before you commit.

My recommendation: start zone-redundant, add a backup to a second region, and test the failover before you need it. Keep single-zone deployments for demos and dev environments that nobody depends on.

## Sources

- https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview
- https://learn.microsoft.com/en-us/azure/reliability/regions-overview
- https://learn.microsoft.com/en-us/azure/reliability/regions-paired
- https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview
- https://learn.microsoft.com/en-us/azure/reliability/reliability-virtual-machines
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones
