---
title: "Azure Virtual Machine Scale Sets Explained: When to Use Them"
summary: "Azure Virtual Machine Scale Sets run a load-balanced group of identical VMs that grows or shrinks with demand. How autoscale, Uniform and Flexible work."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [azure-virtual-machine-scale-sets, azure-autoscale, azure-load-balancer, availability-zones, azure-virtual-machines]
video: L8nJi5Fs8IA
video_title: "Azure Virtual Machine Scale Sets: Scale Your App Automatically"
video_date: 2026-12-06
keypoints:
  - "Azure Virtual Machine Scale Sets create and manage a group of load-balanced VM instances whose count can change with demand or a schedule."
  - "Scale sets have no extra cost. You pay for the compute, network and storage resources the instances use."
  - "A scale set supports up to 1,000 instances with Marketplace or Azure Compute Gallery images, and 600 with a managed image."
  - "The orchestration mode, Uniform or Flexible, is set at creation and can't be changed later. Microsoft recommends Flexible."
  - "Autoscale scales out if any scale-out rule triggers, but scales in only if all scale-in rules trigger. A scale set allows up to 20 autoscale rules."
  - "A scale set alone can't protect you against data center failures. Spreading instances across availability zones can."
faq:
  - q: "Does creating a scale set turn on autoscale automatically?"
    a: "No. A scale set can also be scaled manually. You add autoscale rules based on metrics or schedules yourself, and you set a minimum and maximum instance count that autoscale stays within."
  - q: "Can I switch a scale set from Uniform to Flexible orchestration?"
    a: "No. Microsoft Learn states that the orchestration mode is defined when you create the scale set and cannot be changed or updated later. To change modes you deploy a new scale set and move the workload."
  - q: "Can a scale set mix Spot VMs and regular VMs?"
    a: "Only in Flexible orchestration. A Flexible scale set can hold both Spot and regular priority instances. In Uniform orchestration, the instances must be either all Spot or all regular."
  - q: "Are unhealthy instances replaced automatically?"
    a: "Only if you turn on automatic instance repairs and enable health monitoring through the Application Health extension or a load balancer health probe. The default repair action is Replace, and the default grace period is 10 minutes."
  - q: "Does AKS use Virtual Machine Scale Sets?"
    a: "Yes, by default. Microsoft Learn says AKS node pools use Virtual Machine Scale Sets to manage the VMs that run your applications. AKS also supports Virtual Machines node pools, where AKS manages individual VMs directly."
---

Azure Virtual Machine Scale Sets (VMSS) let you create and manage a group of load-balanced virtual machines from one shared configuration and change the number of instances automatically with demand or a schedule. The scale set itself is free; you pay only for the VMs, disks and networking the instances use. Use a scale set when several identical VMs run the same stateless workload, such as a web front end, an API or queue workers.

## What are Azure Virtual Machine Scale Sets?

A scale set is a single Azure resource that holds a VM model (image, size, disks, network, extensions) and creates instances from that model. Each instance is a VM that starts from the same base OS image and configuration.

Three VMs created by hand drift apart over time. A scale set adds new instances from the current model, so a VM created during a traffic spike arrives ready to work.

Key facts from Microsoft Learn:

- **Images:** Windows or Linux from Azure Marketplace, or a custom image from [Azure Compute Gallery](https://www.m365.fm/entity/azure-compute-gallery/).
- **Size limit:** up to 1,000 instances with Marketplace or Compute Gallery images, and 600 with a managed image.
- **Cost:** there is no extra charge for the scale set itself. You pay for the compute, network and storage the instances use, so ten running instances cost more than two.
- **Disks:** Microsoft recommends Azure managed disks for the best performance with production workloads.

## How does traffic reach the instances?

A scale set creates the instances, but a load balancer spreads incoming traffic across them. Azure Load Balancer distributes traffic at layer 4 (TCP and UDP). Azure Application Gateway works at layer 7 and adds TLS termination and HTTP-based routing.

A health probe checks each instance on a port or a health page. When an instance fails the probe, the load balancer stops sending it new connections. The probe doesn't restart or replace the VM; that is the job of automatic instance repairs. For the details of public and internal frontends, see [What is Azure Load Balancer](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-load-balancer-public-vs-internal/).

My rule of thumb: the health endpoint should test what users depend on. A VM that is switched on but returns errors must fail the probe.

## How does autoscale work for Azure Virtual Machine Scale Sets?

Autoscale changes the instance count between a minimum and a maximum you define, based on rules. You can change capacity in four ways: manually, on a schedule, with metric-based rules, or with predictive autoscale based on usage patterns.

Metric rules can use host metrics without installing anything: Percentage CPU, Network In and Out, disk read and write bytes and operations, and CPU credits for burstable sizes. You can also scale on guest metrics, Application Insights response times or a Service Bus queue.

Five autoscale settings decide how it behaves:

| Setting | What it does |
|---|---|
| Minimum | Autoscale never scales below this count |
| Maximum | Autoscale never scales above this count, which caps cost |
| Default | If metrics can't be read, autoscale scales out to this count but doesn't scale in |
| Cooldown | Wait time after a scale action before the same rule can trigger again |
| Duration (time window) | How far back autoscale looks at metrics, which smooths short spikes |

Autoscale is deliberately asymmetric. If any scale-out rule triggers, it scales to the highest capacity requested. It scales in only if all scale-in rules trigger. A scale set can have up to 20 autoscale rules.

My recommendation: start with one CPU or queue rule pair plus a schedule for known peaks such as the start of the workday or month-end. New instances need time to boot and start the app, so a rule that only fires at high CPU often reacts too late.

## Uniform vs Flexible: which orchestration mode should you choose?

Choose Flexible for new deployments. Microsoft Learn calls Flexible the recommended orchestration mode. The mode is fixed at creation and can't be changed later, so this decision matters more than it looks.

| | Uniform | Flexible |
|---|---|---|
| Optimized for | Large-scale workloads with identical instances | High availability and scalability with identical or mixed VM types |
| VM types | Identical instances from one predefined VM profile | Can mix VM types |
| Spot and regular VMs | All Spot or all regular | Both in one scale set |
| Management APIs | Scale set VM APIs only | All standard VM APIs |
| Fault domains | Can't assign a VM to a specific fault domain | Spread evenly by default; a VM can be assigned to a specific fault domain |

Flexible instances are standard Azure VMs, which helps with existing tooling. Service Fabric clusters are a Uniform-only scenario.

## How do you update and repair instances without downtime?

Use the Rolling upgrade policy and turn on automatic instance repairs. Both depend on a working health signal.

Scale sets offer three upgrade policy modes:

- **Automatic:** no guarantee about order; all instances may go down at once. Microsoft suggests it for dev/test scenarios.
- **Manual:** existing instances don't change until you update them; new instances use the latest model.
- **Rolling:** updates in batches, with settings for batch size and maximum healthy percentage. Microsoft calls it the safest way to update production. Flexible requires the Application Health extension for this; Uniform accepts a health probe or the extension.

If the scale set is part of a Service Fabric cluster, Automatic is the only available upgrade mode.

Automatic instance repairs replace, reimage or restart an instance that the health extension or load balancer probe reports as unhealthy. Replace is the default action, the grace period defaults to 10 minutes, and no more than 5% of instances are repaired at a time (one at a time below 20 instances). You have to opt the scale set into automatic repairs.

For resilience beyond a single machine, place instances across availability zones. Microsoft Learn is explicit that a scale set alone can't protect you against data center failures. See [Azure availability zones explained](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/).

## When should you use a scale set instead of a single VM?

Use a scale set when you can answer yes to four questions:

1. Can any instance handle any request or work item?
2. Does demand rise and fall enough to justify adding and removing VMs?
3. Can every new instance start from the same image without manual setup?
4. Does important data live outside the VM's local disk, in a database or shared storage?

Good fits are web front ends, APIs, queue workers and repeatable batch jobs. A single VM is the better choice for a server with a unique role, a small steady workload, or software that keeps state on its local disk. Adding instances also doesn't fix a slow database query; it multiplies the load on it.

My recommendation: set the minimum to what keeps the app available, set the maximum to what your budget allows, then adjust rules from real monitoring data. If you need to provision mixed Spot and Standard capacity across many VM sizes in one request, compare [Azure Compute Fleet vs scale sets](https://www.m365.fm/community/u/mirko-p/blog/azure-compute-fleet-explained-vs-scale-sets/). The [scale sets entity page](https://www.m365.fm/entity/azure-virtual-machine-scale-sets/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview
- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes
- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview
- https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-understanding-settings
- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy
- https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-instance-repairs
- https://learn.microsoft.com/en-us/azure/aks/core-aks-concepts
