---
title: "What Is an Azure Virtual Machine? Parts, Sizes and Costs"
summary: "An Azure virtual machine is a computer you rent in Azure: Microsoft runs the hardware, you manage the OS. Learn its parts, sizes, billing and when to use one."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-virtual-machines, azure-virtual-machine-scale-sets, azure-spot-virtual-machines, azure-hybrid-benefit, azure-app-service, availability-zones]
video: 9ju1K6lSe5c
video_title: "Azure Virtual Machines   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "An Azure virtual machine is an on-demand computing resource: Microsoft maintains the physical hardware, and you configure, patch and install software on the VM."
  - "Every Azure VM is a bundle of resources: a size (vCPUs and memory), managed disks, a virtual network with a NIC and IP address, an optional network security group and, in some cases, an OS license."
  - "Azure bills a VM hourly by size and operating system and charges only for the minutes used in a partial hour. Storage is billed separately."
  - "A VM in the Stopped (deallocated) state is not billed for compute, but its disks and networking resources keep incurring charges."
  - "In a size name, the number is the vCPU count and lowercase letters add features: a means AMD, p means ARM, d means a local temporary disk."
  - "Microsoft rates Virtual Machines as high operational overhead, while App Service is low and Azure Functions is very low."
faq:
  - q: "Is an Azure virtual machine IaaS or PaaS?"
    a: "An Azure virtual machine is infrastructure as a service (IaaS). Microsoft's compute decision guide says that with IaaS Microsoft manages the infrastructure and you manage the VMs. App Service and Container Apps are PaaS, and Azure Functions is functions as a service."
  - q: "Do I still pay for an Azure VM when I shut it down from inside Windows or Linux?"
    a: "Yes. A shutdown from inside the guest OS leaves the VM in the Stopped (allocated) state, which is still billed. Stop it from the Azure portal, CLI or PowerShell so it reaches Stopped (deallocated). Disks and networking still cost money in that state."
  - q: "Can I change the size of an Azure VM later?"
    a: "Yes. You can scale a VM up or down whether it is running or deallocated. If it is running, the resize restarts it, and sometimes you must deallocate it first because the new size is not available on the current hardware cluster. Treat a resize as a disruptive change."
  - q: "How many VMs can I create in a new subscription?"
    a: "Microsoft Learn lists a default quota of 20 total VM cores per region per subscription. You can raise it with a support ticket. Even with approved quota, a deployment can still fail if the region or availability zone has no capacity left."
  - q: "Which disk type can I use as the OS disk?"
    a: "Premium SSD, Standard SSD and Standard HDD can be OS disks. Ultra Disk and Premium SSD v2 cannot. Microsoft will retire Standard HDD as an OS disk option on September 8, 2028, so pick an SSD type for new VMs."
---

An Azure virtual machine (Azure VM) is an on-demand server you rent in Microsoft's cloud. Microsoft runs the physical hardware. You pick the CPU, memory, disks and network, and you manage the operating system. That makes an Azure VM infrastructure as a service (IaaS). Choose a VM when you need more control than App Service or Azure Functions give you. In return, you configure, patch and install the software yourself.

## What is an Azure virtual machine used for?

Because you control the full operating system, an Azure VM fits almost any server workload. Microsoft lists three typical uses:

- **Development and test:** spin up a machine with the exact configuration you need, and delete it afterward.
- **Applications in the cloud:** pay for extra VMs when demand is high and shut them down when it is not.
- **Extended datacenter:** VMs in an Azure virtual network that connect to your organization's network.

There are also workloads where a VM is usually the only realistic option: a lift-and-shift migration of an existing server without code changes, software that needs a full operating system, or SAP landscapes (see [SAP on Azure explained](https://www.m365.fm/community/u/mirko-p/blog/azure-meets-sap-sap-on-azure-explained/)).

## What are the parts of an Azure VM?

An Azure VM is a bundle of resources, and several parts have their own bill.

| Part | What it does | Billing note (Microsoft Learn) |
|---|---|---|
| Size | Sets vCPUs and memory | Hourly rate by size and OS |
| OS disk | Holds the operating system | Usually 127 GiB, charged at the regular disk rate |
| Data disks | Hold your data | Charged as managed disks |
| Local temporary disk | Scratch space on some sizes | Not charged, lost on deallocation |
| Virtual network and IP address | Private address, optional public one | Own pricing pages |
| Network interface (NIC) | Connects the VM to the network | No separate cost |
| Network security group | Filters inbound and outbound traffic | No additional charge |
| OS license | Windows Server, in some cases | Can be reduced with Azure Hybrid Benefit |

### Which disk types can an Azure VM use?

Azure managed disks come in five types: Ultra Disk, Premium SSD v2, Premium SSD, Standard SSD and Standard HDD. Ultra Disk and Premium SSD v2 can't be used as OS disks.

My rule of thumb: keep data on a separate data disk, not on the OS disk. If the VM breaks, you detach the data disk and attach it to a new VM. Never put anything you need to keep on the local temporary disk, because Azure deletes its contents when the VM is deallocated.

## What Azure VM sizes are there, and how are they named?

Azure groups VM sizes into types: general purpose, compute optimized, memory optimized, storage optimized, GPU accelerated, FPGA accelerated and high performance compute.

| Family | Type | Typical workloads |
|---|---|---|
| B | General purpose, burstable | Web servers, proofs of concept, small databases, dev build environments |
| D | General purpose | Enterprise apps, relational databases, in-memory caching, data analytics |
| F | Compute optimized | Batch processing, application servers, medium-traffic web servers |
| E | Memory optimized | Relational databases, in-memory analytics |
| L | Storage optimized | High disk throughput, big data, data warehousing |
| N (NC, ND, NV, NG) | GPU accelerated | AI, visualization, virtual desktops |

The B family is the only VM type that uses CPU credits. It builds up credits while running below its base CPU performance and spends them when it bursts above it. When the credits run out, it is throttled back to its base performance.

Size names follow a fixed pattern: family, number of vCPUs, lowercase feature letters, version. In `Standard_D4ads_v5`, D is the family, 4 is the vCPU count, a means AMD, d means a local temporary disk, s means the size is compatible with any Premium SSD type, and v5 is the version. A p in that position means an ARM-based processor.

My recommendation: start one size smaller than your guess, watch CPU and memory for a week, then resize. Resizing is supported whether the VM is running or deallocated, but a running VM restarts.

## When should you use an Azure VM instead of a managed service?

Use a VM when you need control over the operating system or are moving a server as-is. For a new web app or API, a managed service is usually the better default. Microsoft's compute decision guide rates the operational overhead like this:

| Service | Operational overhead | Best for teams with |
|---|---|---|
| Virtual Machines | High: full infrastructure management | Traditional IT operations experience |
| App Service | Low: platform handles infrastructure | Application developers focused on code |
| Container Apps | Low: abstracted Kubernetes management | Modern patterns without Kubernetes complexity |
| Azure Functions | Very low: serverless management | Developers who build event-driven solutions |

The hidden cost of a VM is time: patching, monitoring and being on call.

## How much does an Azure virtual machine cost?

Azure charges an hourly price based on the VM's size and operating system, and for partial hours only the minutes used. Storage is priced and charged separately. Prices vary by region, so check the Azure pricing calculator.

The levers that change the bill:

- **Deallocate, don't just shut down:** a VM shut down from inside the guest OS is Stopped (allocated) and still billed. Stopped (deallocated) stops compute charges, but disks and networking still cost money.
- **Reserved VM Instances:** a one-year or three-year commitment. The discount covers only the compute part, not Windows software costs, and it does not reserve capacity.
- **Azure Spot Virtual Machines:** unused capacity at a significant discount, with no SLA and eviction at 30 seconds' notice. B-series sizes are not supported. See [Azure Spot VMs for AVD](https://www.m365.fm/community/u/mirko-p/blog/azure-spot-vms-for-avd-where-they-work-and-where-they-dont/) for where they fit.
- **Azure Hybrid Benefit:** reuse existing Windows Server licenses, explained in [how Azure Hybrid Benefit lowers VM cost](https://www.m365.fm/community/u/mirko-p/blog/azure-hybrid-benefit-for-windows-how-it-lowers-vm-cost/).

My advice: delete test VMs, orphaned disks and old snapshots every month. A forgotten VM costs the same as a useful one.

## How do you make an Azure VM highly available?

One VM is a single point of failure. For production, run at least two instances across zones or in an availability set.

- **Availability zones:** three zones per supported region, each with a distinct power source, network and cooling. Spreading instances across availability zones meets the 99.99% SLA for zone-spread instances.
- **Availability sets:** Microsoft recommends two or more VMs in a set to meet the 99.95% SLA. The set itself is free.
- **Virtual Machine Scale Sets:** a group of load-balanced VMs that grows or shrinks with demand or on a schedule. You pay only for the VM instances.
- **Azure Site Recovery:** replicates VMs to a secondary location, such as another region, so you can fail over during an outage.

The [Azure Virtual Machines entity page](https://www.m365.fm/entity/azure-virtual-machines/) collects related articles.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-machines/overview
- https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/overview
- https://learn.microsoft.com/en-us/azure/virtual-machines/vm-naming-conventions
- https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/general-purpose/b-family
- https://learn.microsoft.com/en-us/azure/virtual-machines/disks-types
- https://learn.microsoft.com/en-us/azure/virtual-machines/resize-vm
- https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing
- https://learn.microsoft.com/en-us/azure/virtual-machines/prepay-reserved-vm-instances
- https://learn.microsoft.com/en-us/azure/virtual-machines/spot-vms
- https://learn.microsoft.com/en-us/azure/virtual-machines/availability
- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-use-availability-zones
- https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree
