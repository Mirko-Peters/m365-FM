---
title: "Azure Dedicated Host Explained: When a Private Server Pays Off"
summary: "Azure Dedicated Host is a physical Azure server reserved for one subscription. What you get, how host groups and fault domains work, and when it pays off."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-dedicated-host, azure-virtual-machines, azure-hybrid-benefit, availability-zones, azure-reservations]
video: mnPgXJrCpno
video_title: "Azure Dedicated Host   Simply Explained"
video_date: 2026-11-29
keypoints:
  - "Azure Dedicated Host is a physical server in an Azure datacenter that is dedicated to one Azure subscription. No other customer's VMs run on it."
  - "A host group sets the region, an optional availability zone and the fault domain count. Each host is assigned to one fault domain."
  - "Each host SKU supports one VM series and one hardware type. The host resize feature only moves a host to newer hardware in the same VM family; any other change needs a new host."
  - "You pay for the whole host whether it carries one VM or none. VMs placed on it show no separate compute charge, but software, storage and network are billed separately."
  - "Maintenance control lets you apply platform updates that don't need a restart at a time you choose within a rolling 35-day window."
  - "Dedicated hosts don't support live migration. After a hardware failure, Azure service-heals the host and its VMs to a healthy node."
  - "With Azure Hybrid Benefit, Windows Server Datacenter licenses can be applied to individual VMs or to the entire dedicated host."
faq:
  - q: "Can I move an existing Azure VM onto a dedicated host?"
    a: "Yes, but the VM must be stopped (deallocated) first, so plan downtime. Its size must be from the host's size family, it must be in the same region and availability zone as the host group, and it can't be in an availability set or a proximity placement group."
  - q: "Can I use Azure Dedicated Host with VM scale sets?"
    a: "Yes. A scale set can be placed on a host group when automatic placement is enabled on that host group. Azure then places the scale set instances on hosts in the group that have enough free capacity."
  - q: "Can I use accelerated networking on a dedicated host?"
    a: "No. Microsoft lists it as a limitation: you can't select hardware capabilities such as accelerated networking when you create a dedicated host, and you can't create VMs or scale sets with accelerated networking on one. Check this before you move network-heavy workloads."
  - q: "Can I commit to a dedicated host for a lower price?"
    a: "Yes. Azure Reservations for Dedicated Host run for one or three years, cover only the compute part and apply to host SKUs of the same VM series in one region. A reservation is a billing discount and doesn't guarantee that host capacity will be available when you deploy."
---

Azure Dedicated Host is a physical server in an Azure datacenter that Microsoft dedicates to one Azure subscription. You still deploy normal Azure virtual machines, but no other customer's VMs run on that hardware. Because you pay for the whole host whether it is full or empty, it pays off when a regulation, contract or licensing model requires host-level isolation and your VMs can fill most of the server.

## What is Azure Dedicated Host?

Azure Dedicated Host is a service that gives one subscription an entire physical server. You create the host as an Azure resource and then place compatible VMs on it.

A **host** is the physical machine that supplies processor cores and memory to virtual machines. With a standard [Azure VM](https://www.m365.fm/entity/azure-virtual-machines/), Azure picks a suitable host for you and other customers' VMs may share it. With [Azure Dedicated Host](https://www.m365.fm/entity/azure-dedicated-host/), you decide which of your own VMs share the server.

You don't get bare metal. Azure still runs the hypervisor, power, cooling, network and hardware repairs. Dedicated Host changes where your VMs run, not who operates the datacenter.

## How do host groups, hosts and fault domains fit together?

A host group is the container for dedicated hosts. It sets the region, an optional availability zone and the number of fault domains, and each host is assigned to one fault domain.

The order is always the same:

1. **Create a host group.** Pick the region and, if you use zones, one [availability zone](https://www.m365.fm/entity/availability-zones/). A host group can't span zones, so a zone-redundant design needs one host group per zone.
2. **Set the fault domain count.** Hosts in different fault domains sit on different physical racks, so a single rack failure doesn't hit every host. Use a count of 1 if you don't want to span fault domains.
3. **Create hosts.** Each host uses a host SKU that matches one VM series and hardware type, and you assign it to a fault domain.
4. **Place VMs.** Choose a specific host, or enable automatic placement on the host group and let Azure choose a host with enough free capacity.

Fault domains are scoped to the host group, so don't assume separation between two host groups in the same zone.

## Which VMs can run on an Azure Dedicated Host?

Only VM sizes from the series that the host SKU supports. You can mix different sizes of that series until the host runs out of capacity.

A host built for one VM series won't accept sizes from another series. Once a host is provisioned, you can't freely change its size or type. The one exception is the host resize feature: it moves a host and its VMs to a newer hardware generation of the same VM family, for example Dsv3-Type3 to Dsv3-Type4, but not to Esv3 or to an older type. During the resize the host and its VMs are unavailable, and non-persistent data such as the temp disk is lost. For a different series, you create a new host and move the VMs. The sizes and hardware types on offer also vary by region.

| Question | Standard Azure VM | Azure Dedicated Host |
|---|---|---|
| Who else runs on the hardware? | Possibly other customers | Only VMs from your subscription |
| What do you pay for? | Each VM | The whole host, used or not |
| Who chooses placement? | Azure | You, or Azure inside your host group |
| VM sizes available | All sizes in the region | Only the series of the host SKU |
| Platform maintenance | Azure schedules it | You can schedule it within a 35-day window |
| Accelerated networking | Available on supported sizes | Not supported |
| Change size later | Resize the VM | Host resize only to newer hardware in the same VM family |

## How does maintenance work on a dedicated host?

With maintenance control (host scope) you can schedule platform updates that don't require a restart anytime within a rolling 35-day window. A maintenance window must be at least two hours. When the 35 days end, Azure applies the pending update, and not necessarily in the order of your fault domains.

This helps latency-sensitive workloads that notice even a short pause. You can move traffic first, warn users and pick a quiet hour. You can postpone an update, but you can't skip it.

Dedicated hosts don't support live migration. If the hardware fails, Azure by default service-heals the host to a healthy node and moves all its VMs there, so expect the VMs to restart. Teams with strict compliance needs can disable **Automatically replace host on failure**. That is a create-time setting and can't be changed later. Without it, a failed host is eventually deallocated and you redeploy its VMs yourself.

My rule of thumb: never design around one dedicated host. Run at least two copies of anything important on hosts in different fault domains, put a load balancer in front, and test that the app survives a restart.

## How does Azure Dedicated Host billing and licensing work?

You pay for the dedicated host itself, whether it runs one VM, ten VMs or none. VMs placed on the host show no separate compute charge, but storage, networking and software licenses are still billed.

That is the capacity trap. A half-empty host costs the same as a full one, so plan the VM list, the series and the total vCPU and memory before you create anything.

Licensing can change the math:

- **Windows Server:** with [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/), you need on-premises core licenses with active Software Assurance or a qualifying subscription. Datacenter edition licenses can be applied to individual VMs or to the entire dedicated host. Check the exact core counts against the Microsoft Product Terms. The details are in [Azure Hybrid Benefit for Windows: how it lowers VM cost](https://www.m365.fm/community/u/mirko-p/blog/azure-hybrid-benefit-for-windows-how-it-lowers-vm-cost/).
- **SQL Server:** with Software Assurance on SQL Server Enterprise and the dedicated host licensed at host level, Microsoft grants unlimited virtualization rights.
- **Commitments:** [Azure Reservations](https://www.m365.fm/entity/azure-reservations/) for Dedicated Host run for one or three years, cover only compute and apply across host SKUs of the same VM series in one region. They don't guarantee capacity. The general trade-offs are in [Reservations or savings plans for AVD](https://www.m365.fm/community/u/mirko-p/blog/reservations-or-savings-plans-for-avd-which-to-buy/).

Unlimited virtualization rights don't create capacity. The host still fits only the VMs that its cores and memory allow.

My recommendation: get the current host price for your region from the Azure pricing calculator and have your licensing partner confirm what your existing licenses allow before you commit.

## When should you use Azure Dedicated Host?

Use it when you must prove host-level isolation or when licensing at host level is cheaper, and your workload is steady enough to fill a host.

Good fits:

- Regulated workloads where an auditor, contract or policy requires single-tenant hardware
- Steady Windows Server or SQL Server estates that can fill most of a host
- Latency-sensitive apps that need control over maintenance timing

Poor fits:

- One or two small VMs that change size often
- Short projects or test environments that come and go
- Workloads that need many different VM series

Ask three questions before you create a host. Do you really need a physical server of your own? Can your VMs use most of it? Can your application survive one host going down? If the first answer is no, stay with regular VMs. If the second is no, you may solve a compliance requirement and create a budget problem.

## Sources

- [Microsoft Learn: Overview of Azure Dedicated Hosts for virtual machines](https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts)
- [Microsoft Learn: Deploy VMs and scale sets to dedicated hosts](https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts-how-to)
- [Microsoft Learn: Maintenance control for Azure virtual machines](https://learn.microsoft.com/en-us/azure/virtual-machines/maintenance-configurations)
- [Microsoft Learn: Explore Azure Hybrid Benefit for Windows VMs](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/hybrid-use-benefit-licensing)
- [Microsoft Learn: Prepay for Azure Dedicated Hosts to save money](https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts/prepay-reserved-instances)
- [Azure: Azure Hybrid Benefit](https://azure.microsoft.com/en-us/pricing/hybrid-benefit/)
