---
title: "Azure High Availability Design: A Checklist for Workloads"
summary: "Azure high availability design starts with targets per user flow, zone redundancy, tested scaling, self-healing and proof through fault and load tests."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [high-availability, azure-well-architected-framework, availability-zones, azure-chaos-studio, azure-monitor]
video: VkB2eT47r0s
video_title: "Azure Solutions Break Under Pressure   How to Design Resilient, Highly Available Workloads That Surv"
video_date: 2026-12-08
keypoints:
  - "The Azure Well-Architected Framework reliability checklist has ten items, RE:01 to RE:10, from simple design to continuous health measurement."
  - "Microsoft recommends a zone-redundant deployment for many production workloads and says to start there if you aren't sure which approach to pick."
  - "A zonal deployment pinned to one availability zone doesn't, by itself, increase resiliency; it only reduces latency between components."
  - "A composite SLO is the product of its parts: Microsoft's example multiplies 99.95% by 99.99999% to get about 99.95%."
  - "Microsoft notes that zone resilience for a VM doesn't guarantee the target zone has capacity, so plan headroom in the surviving zones."
  - "Infrastructure Resiliency Manager, under Resiliency in the Azure portal, shows zone resilience posture at no additional cost without a usage plan."
faq:
  - q: "Is high availability the same as disaster recovery in Azure?"
    a: "No. High availability keeps a workload serving users while a component, datacenter or zone fails. Disaster recovery restores service after a larger loss, such as a region outage. Microsoft says every workload needs some DR mitigation regardless of its reliability targets, so you plan both."
  - q: "Can I make an existing Azure workload zone redundant without redeploying?"
    a: "It depends on the service. Microsoft classifies services as always zone resilient, enablement, modification or redeployment. Azure SQL Database (most tiers), Azure Storage and App Service are listed as enablement with no or minimal downtime, while AKS, Azure Container Apps and the SQL Database Hyperscale tier need a redeployment."
  - q: "Does the Azure SLA tell me how available my application will be?"
    a: "No. Microsoft states that SLAs don't guarantee an offering as a whole and that you shouldn't use them as is without understanding their scope. Use them as one input to a composite SLO that also covers your code, configuration, operations and external dependencies."
  - q: "Should I run chaos experiments in production?"
    a: "Start in non-production. Microsoft recommends moving to production only after you have exhausted the insights from test environments and have safeguards to limit blast radius and roll back quickly. Tell stakeholders up front that fault injection in production can cause downtime."
  - q: "Do I need multiple regions for high availability?"
    a: "Not always. Microsoft says mission-critical workloads should use both availability zones and multiple regions, while for a cost-sensitive internal app it describes zone-redundant deployment with backups across regions as a good balance. Decide per flow, based on what an hour of downtime costs."
---

Azure high availability design means building a workload that keeps serving users when a component, datacenter or availability zone fails. In practice: set targets per user flow, deploy zone-redundant by default, scale ahead of peaks, build in self-healing, and prove it with fault and load tests.

Most outages that feel like "Azure failed" trace back to design choices: one zone, loose scaling rules, untested failover or a hidden dependency. This checklist follows the reliability pillar of the Azure Well-Architected Framework (WAF), with one question per item.

## What does Azure high availability design require?

It requires measurable targets, redundancy for critical flows, scaling, self-healing, monitoring and regular tests. The WAF reliability checklist breaks this into ten items:

| WAF item | What it asks | The question to answer for your workload |
|---|---|---|
| RE:01 | Simple, efficient design | Which components could you remove? |
| RE:02 | Identify and rate user and system flows | Which flows must never stop? |
| RE:03 | Failure mode analysis | What breaks, and what depends on it? |
| RE:04 | Reliability and recovery targets | What SLO, RTO and RPO per flow? |
| RE:05 | Redundancy at different levels | Is every critical flow zone redundant? |
| RE:06 | Timely, reliable scaling | Does scaling start before users feel it? |
| RE:07 | Self-preservation and self-healing | What happens when a dependency is slow? |
| RE:08 | Chaos engineering and testing | When did you last inject a fault? |
| RE:09 | Tested disaster recovery plans | Does the DR plan cover the whole system? |
| RE:10 | Continuous health measurement | Do you notice problems before users do? |

The video groups these ideas into five pillars: availability, redundancy, elasticity, observability and security. They aren't the official [Well-Architected Framework pillars](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/), but they map onto RE:04 to RE:10.

## How do you set availability targets for an Azure workload?

Set a service level objective (SLO) per critical flow, then calculate whether your design can reach it. Microsoft defines an SLO as a measurable target you set for customer interactions, and an SLA as a contractual agreement with possible financial consequences for the provider.

Define two more terms per flow:

- **RTO (recovery time objective):** the maximum time the application can be unavailable after an incident.
- **RPO (recovery point objective):** the maximum acceptable duration of data loss.

A **composite SLO** is the product of its parts. Microsoft's example: 99.95% × 99.99999% = about 99.95%. In its Contoso example, platform components came to 99.68% per month; adding code, configuration and operations lowered the overall target to 99.45%, about four hours of downtime a month. Microsoft states that SLAs don't guarantee an offering as a whole, so a service SLA is an input, not your answer.

Allowed downtime in a 730-hour month:

| Monthly target | Allowed downtime per month |
|---|---|
| 99.0% | about 7.3 hours |
| 99.5% | about 3.65 hours |
| 99.9% | about 44 minutes |
| 99.95% | about 22 minutes |
| 99.99% | about 4.4 minutes |

If the math lands below what the business expects, change the design now, not after the first incident.

## Should you deploy zone-redundant or zonal resources?

Deploy zone-redundant unless you have a reason not to. Microsoft says a zone-redundant deployment offers the best balance of trade-offs for many production workloads and recommends starting there if you're unsure.

| Approach | What it protects against | Watch out for |
|---|---|---|
| Locally redundant | No protection against a zone outage | Any outage in part of the region can hit you |
| Zonal (pinned) | Nothing extra by itself; lower latency between components | You build replication and failover yourself |
| Zone-redundant | Outage of a datacenter or availability zone | Surviving zones need enough capacity; zone resilience doesn't guarantee capacity |
| Multi-region | Region-wide outages | Usually asynchronous replication and higher cost |

Many teams confuse the two: a zonal resource is pinned to one zone and isn't automatically resilient to its failure, while the platform spreads a zone-redundant resource across zones. For details, see [zonal vs zone-redundant availability zones](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/).

Microsoft says mission-critical workloads should use multiple availability zones and multiple regions. If your flows can't tolerate a region outage, the [region outage architecture guide](https://www.m365.fm/community/u/mirko-p/blog/azure-region-outage-resilient-architecture/) covers ingress, DNS and capacity.

## How do you check which workloads are at risk right now?

Open **Resiliency** in the Azure portal and expand **Infrastructure resiliency** to see the zone resilience posture of your resources and service groups. This Azure Infrastructure Resiliency Manager view, with goals and recommendations, costs nothing extra without a usage plan. Availability Zone Down Drills and Recovery Orchestration Plans are paid and need a usage plan.

Then do the video's ten-minute exercise: list your customer-facing workloads and mark each one running in a single zone or region. Fix those first.

Converting is often possible in place. Microsoft sorts services into four groups: always zone resilient (for example Key Vault and Service Bus), enablement (Azure SQL Database in the Business Critical, General Purpose and Premium tiers, Azure Storage, App Service), modification (for example Azure Virtual Machines) and redeployment (for example AKS, Azure Container Apps and the SQL Database Hyperscale tier). Microsoft suggests this order: networking, operational data stores, then compute.

## How do you make scaling and self-healing reliable?

Scale horizontally, automate it, and buy time with headroom. Microsoft says the system must be horizontally scalable and suggests headroom, for example running VMs at about 75% utilization to absorb load while scaling takes place.

Rules from the WAF scaling guidance:

- Set a maximum number of scale units to avoid runaway costs.
- Pair every scale-out trigger with a scale-in trigger.
- For known peaks, use a scheduled policy that starts enough instances before load arrives.
- Some services scale slowly: API Management can take up to 45 minutes to scale.

For self-healing, Microsoft lists retries for transient faults, bulkheads that contain failures, dead-letter queues, automated failover and a graceful degradation mode, such as switching to read-only with cached data when a database is down. In my experience, aggressive retries against a slow tier make the overload worse.

## How do you prove your design is highly available?

Test it with faults and load, on a schedule. Microsoft's guidance: run chaos experiments regularly, give each a clear hypothesis, contain the blast radius and start in non-production. [Azure Chaos Studio](https://www.m365.fm/entity/azure-chaos-studio/) injects the faults, and [Azure Load Testing](https://www.m365.fm/entity/azure-load-testing/), part of Azure App Testing, runs the load side. Together they show behavior under realistic conditions.

My recommendation: run a zone fault experiment against your most critical flow under realistic load before promising any SLO to the business. If it recovers within its RTO, you have evidence. If not, you found the gap before your customers did.

High availability doesn't replace disaster recovery. RE:09 asks for tested DR plans that cover the whole system; a [cross-region restore drill](https://www.m365.fm/community/u/mirko-p/blog/azure-backup-cross-region-restore-disaster-recovery-drill/) is a good start.

## Sources

- https://learn.microsoft.com/en-us/azure/well-architected/reliability/checklist
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/regions-availability-zones
- https://learn.microsoft.com/en-us/azure/reliability/availability-zones-enable-zone-resiliency
- https://learn.microsoft.com/en-us/azure/resiliency/infrastructure-resiliency-manager-overview
- https://learn.microsoft.com/en-us/azure/reliability/reliability-virtual-machines
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/scaling
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/self-preservation
- https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy
