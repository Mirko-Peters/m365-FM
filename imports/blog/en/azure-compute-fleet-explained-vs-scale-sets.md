---
title: "Azure Compute Fleet Explained: When to Use It Over Scale Sets"
summary: "Azure Compute Fleet provisions up to 10,000 Spot and Standard VMs across several VM sizes in one request. How it works, its limits and when scale sets fit."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-compute-fleet, azure-virtual-machine-scale-sets, azure-spot-virtual-machines, azure-virtual-machines, availability-zones]
video: zrBeAEbvb2g
video_title: "Azure Compute Fleet Explained: Scale to 10,000 VMs Easily"
video_date: 2026-11-22
keypoints:
  - "Azure Compute Fleet is a capacity provisioning service: it acquires VMs across several VM sizes, zones and pricing models in one API call."
  - "A single fleet can deploy up to 10,000 VMs, as long as the subscription has enough Spot and Standard quota. Fleet doesn't raise any quota."
  - "A fleet request accepts between 1 and 10 VM sizes, and target capacity is set separately for Spot and Standard VMs."
  - "Compute Fleet itself has no extra charge. You pay only for the VMs it launches."
  - "Attribute-based VM selection and Multi-Region Compute Fleet are still in preview. Both require an approved preview sign-up."
  - "Virtual Machine Scale Sets orchestrate the lifecycle of an application tier with autoscale, health repair and rolling upgrades. Compute Fleet does none of that in Launch mode."
faq:
  - q: "Does a Spot eviction in Compute Fleet trigger replacement with Standard VMs?"
    a: "No. Microsoft's FAQ states that a Spot eviction doesn't deploy extra Standard capacity and doesn't convert Spot VMs to Standard VMs. With the Maintain capacity preference, the fleet replaces evicted Spot VMs with other Spot VMs from your allowed sizes. Size your Standard baseline for the minimum throughput you need."
  - q: "What happens to data on a Spot VM in Compute Fleet when it is evicted?"
    a: "The default Spot eviction policy in Compute Fleet is Delete, which deletes the VM and its disks, so any data on them is lost. That differs from regular Spot VMs, which default to Deallocate. Keep task progress and results in durable storage outside the worker."
  - q: "Is Azure Compute Fleet available in Azure Government?"
    a: "No. Microsoft lists Compute Fleet as available in all Azure public cloud regions but not in sovereign clouds, including Azure Government and Azure China."
  - q: "Do I have to delete a fleet when the job is finished?"
    a: "Yes, if you want billing to stop. Standard VMs keep running and billing until you delete them, and Spot VMs keep running until they are evicted. In Launch mode the VMs are standalone and keep running after the fleet object is gone, so delete them separately with the standard VM APIs. Make teardown part of the job pipeline, not a manual step."
  - q: "Can I change the fleet mode after creation?"
    a: "No. You choose Managed mode or Launch mode when you create the fleet, and it can't be changed later. Managed mode keeps the fleet object and maintains capacity, while a Launch mode fleet hands the VMs over and deletes itself a few hours after provisioning."
---

Azure Compute Fleet is an Azure service that provisions a large pool of virtual machines in one request by letting Azure choose from several VM sizes, availability zones and pricing models you approve. Use it for batch, HPC and other ephemeral work that needs thousands of workers. Use Virtual Machine Scale Sets for a long-running application tier.

The core idea: a large job shouldn't fail to start because one exact VM size has no capacity in your region. Instead of a rigid shopping list, you describe what is acceptable, and Azure fills the request from those options.

## What is Azure Compute Fleet?

Azure Compute Fleet is a capacity provisioning service. Microsoft describes its role as "acquire VMs, optionally hand off control", in contrast to scale sets, which act as a lifecycle orchestrator.

A fleet request contains:

- **Allowed VM sizes:** between 1 and 10 SKUs per request, according to the Compute Fleet FAQ.
- **Target capacity:** set individually for Spot and for Standard (pay-as-you-go) VMs.
- **Allocation strategy:** how Azure picks among your sizes, for example by price or by available capacity.
- **Image, network and configuration:** the same things you provide for any VM. Fleet doesn't know what your workers compute.

There is no extra charge for Compute Fleet. You pay for the VMs it launches, under Spot, pay-as-you-go, Reserved Instances or Savings Plans. Fleet is available in all Azure public cloud regions, not in Azure Government or Azure China.

## How many VMs can Azure Compute Fleet deploy?

A single fleet can deploy up to 10,000 VMs. The overview also names a ceiling of 100,000 vCPUs, but describes it once as per fleet and once as across fleets, so treat it as an upper bound and plan against your actual quota. You can create up to 5,000 fleets per region in a subscription.

The limit that matters in practice is quota. Compute Fleet doesn't change Azure quotas: VM and vCPU quotas per subscription, region and VM family still apply. A fleet of 10,000 VMs only works if your quota covers every family you list. Request quota increases before the first large run, not during it.

## How do allocation strategies work?

Allocation strategies tell Azure which of your allowed sizes to use first. Spot and Standard capacity each have their own strategy.

| Capacity type | Strategy | What it does |
|---|---|---|
| Standard | Lowest price (default) | Uses the cheapest size first, then the next cheapest until the target is met |
| Standard | Prioritized | Uses sizes in the priority order you assign |
| Spot | Lowest price (default) | Uses the cheapest Spot sizes first |
| Spot | Capacity optimized | Uses sizes with the most available Spot capacity, even if they cost more |
| Spot | Price capacity optimized (recommended) | Weighs price and available capacity together |

My rule of thumb: for a job with a hard deadline, use price capacity optimized or capacity optimized for Spot and keep a Standard baseline. Lowest price fits backlogs that can wait.

For Spot, the **Maintain capacity** preference makes the fleet replace evicted Spot VMs with other allowed sizes and keep working toward the target. Microsoft recommends it when you select all qualified availability zones and at least three VM sizes. Two details often surprise teams: Compute Fleet's default Spot eviction policy is **Delete**, not Deallocate, and an eviction never triggers extra Standard capacity. For background on Spot behavior, see [Azure Spot VMs: where they work and where they don't](https://www.m365.fm/community/u/mirko-p/blog/azure-spot-vms-for-avd-where-they-work-and-where-they-dont/).

## What are Managed mode and Launch mode?

The mode decides who owns the VMs after provisioning, and you can't change it later.

- **Managed mode (default):** the fleet object persists, Azure maintains capacity, and you can modify capacity and VM sizes on a running fleet. Maintaining Spot capacity works only here.
- **Launch mode:** the fleet provisions the VMs and hands them to you or an external orchestrator such as Slurm, Karpenter or a custom scheduler. The fleet object deletes itself a few hours later.

## Which Compute Fleet features are still in preview?

Two features are in preview, and both need an approved preview sign-up: Multi-Region Compute Fleet, which lets a fleet span up to three regions, and attribute-based VM selection. With attribute-based selection you describe requirements instead of naming SKUs. `vCpuCount` and `memoryInGiB` are required, and you can add attributes such as local storage, accelerator type (GPU, FPGA), architecture (X64, Arm64) or CPU manufacturer. It isn't compatible with the Prioritized or Price capacity optimized strategies.

My recommendation: keep production fleets on an explicit, tested SKU list until attribute-based selection is generally available. Any size Azure could pick must run your image and software correctly.

## Azure Compute Fleet vs Virtual Machine Scale Sets: which fits?

Choose scale sets when you run an application that receives traffic. Choose Compute Fleet when the challenge is acquiring a lot of flexible compute for work that splits into independent tasks.

| | Virtual Machine Scale Sets | Azure Compute Fleet |
|---|---|---|
| Role | Lifecycle orchestrator | Capacity provisioning |
| Scaling | Built-in autoscale (metric, schedule, predictive) | External: your code, orchestrator or scheduler |
| Health and repair | Automatic instance repair via health probes | None after hand-off in Launch mode |
| Updates | Rolling upgrades with automatic rollback | Not applicable in Launch mode |
| Maximum capacity | Up to 1,000 instances per scale set | Up to 10,000 VMs per fleet, subject to regional quota |
| Typical workload | Long-running services: web apps, APIs, microservices | Ephemeral work: batch, HPC, analytics |

Both can live in one architecture: a scale set runs the customer-facing tier while a fleet supplies temporary workers for the heavy background job.

## How should you design a workload for a fleet?

A good fleet workload survives losing any single worker. Ask one question: if a worker stops, can another pick up its task without manual repair?

1. **Keep state outside the VM.** Write results and checkpoints to storage or a database.
2. **Use a durable queue.** Workers pull one task at a time, and unfinished tasks return to the queue.
3. **Make tasks safe to retry.** Running a task twice must not create duplicate or corrupt results.
4. **Size the Standard baseline** from the minimum throughput your deadline needs, and treat Spot as extra speed.
5. **Monitor the job, not only the VM count:** queue backlog, failed tasks, retries, evictions and completion rate.
6. **Delete the fleet when done.** Standard VMs keep billing until you delete them. In Launch mode, delete the handed-off VMs separately.

If you run Windows workers with existing licenses, check whether [Azure Hybrid Benefit for Windows](https://www.m365.fm/community/u/mirko-p/blog/azure-hybrid-benefit-for-windows-how-it-lowers-vm-cost/) applies to the Standard baseline.

## Sources

- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/overview
- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/faq
- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/allocation-strategies
- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/spot-vm-configuration
- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/attribute-based-vm-selection
- https://learn.microsoft.com/en-us/azure/azure-compute-fleet/multi-region-compute-fleet
