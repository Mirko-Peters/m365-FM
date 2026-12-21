---
title: "Azure Reliability Checklist: RE:01 to RE:10 Review Guide"
summary: "The Azure reliability checklist explained: what RE:01 to RE:10 ask for and how to review a workload, from flow ratings and zone risks to chaos tests."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [azure-well-architected-framework, high-availability, availability-zones, azure-resource-graph, azure-chaos-studio, azure-monitor]
video: VkB2eT47r0s
video_title: "Azure Solutions Break Under Pressure   How to Design Resilient, Highly Available Workloads That Surv"
video_date: 2026-12-08
keypoints:
  - "The Well-Architected Reliability design review checklist has ten items, RE:01 to RE:10, from simplicity to health measurement."
  - "RE:02 asks you to identify user and system flows and rate them on a criticality scale based on business requirements."
  - "RE:04 asks for reliability and recovery targets that inform the design and form the foundation of the health model."
  - "Microsoft says production workloads should use multiple availability zones if their region supports availability zones."
  - "A zonal resource sits in one zone you select and does not automatically survive a zone outage; zone-redundant resources span zones."
  - "Availability zones don't protect against a full-region outage, so mission-critical workloads should be both multi-zone and multiregion."
  - "RE:08 asks you to test resiliency with chaos engineering principles and verify recovery within your defined targets."
faq:
  - q: "How often should I run the Azure reliability checklist?"
    a: "Microsoft's reliability design principles apply throughout the development lifecycle and ask you to test failures early and often, so a one-time review is not enough. My rule of thumb: run the full checklist before go-live, repeat it after every major architecture change, and re-check RE:04 targets and RE:10 health data at least once a year with the business owner."
  - q: "Is the Azure reliability checklist the same as the Well-Architected Review?"
    a: "No. The checklist is the list of ten reliability recommendations on Microsoft Learn. The Azure Well-Architected Review is a self-assessment on Microsoft Learn with about 60 questions based on the key recommendations of all pillars; it gives you recommendations and a score you can improve over time. I use the checklist for working sessions with engineers and the Review when I need a documented baseline for management."
  - q: "Do I need multiple regions for every workload to pass the checklist?"
    a: "No. The checklist asks for redundancy that meets your reliability targets, not for the maximum design. Microsoft recommends multiple availability zones for production where the region supports them and suggests considering multiregion plus multi-zone for mission-critical workloads. A low-criticality internal tool can be fine in one region with tested backup and restore."
  - q: "What should I do if compliance doesn't allow a second Azure region?"
    a: "Microsoft's guidance for that case is to plan in-region redundancy together with backup and restore procedures, for example with Azure Backup, and to set recovery objectives that reflect the time a region-wide recovery takes. Document the accepted risk of a full-region outage in your recovery targets so the business signs off on it explicitly."
  - q: "Can Azure Monitor alone cover RE:10?"
    a: "Azure Monitor collects the metrics, logs and traces you need, but RE:10 asks for uptime and reliability indicators across components and critical flows, retained for detection, response and post-incident analysis. That means you still have to define which signals represent a healthy flow and how long you keep the data."
---

The Azure reliability checklist is the Well-Architected Framework's design review list for the Reliability pillar: ten items, RE:01 to RE:10, that you check your workload against. To use it, rate your user flows by criticality, set recovery targets, find single-zone and single-region components, add redundancy and scaling where flows need it, then prove the design with chaos tests and health data.

## What is the Azure reliability checklist?

The Azure reliability checklist is Microsoft's "Design review checklist for Reliability" on Microsoft Learn. Microsoft describes it as a set of recommendations to evaluate the reliability, resiliency and failure recovery strategies in your architecture design.

It belongs to the [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/), which judges one workload at a time. The ten items are:

| Item | What it asks for | Practical question for your review |
|---|---|---|
| RE:01 | Simplicity and efficiency | Which components could we remove without losing a business requirement? |
| RE:02 | Identify and rate user and system flows | Which flows lose revenue or harm people when they stop? |
| RE:03 | Failure mode analysis (FMA) | What does each dependency do to a flow when it fails? |
| RE:04 | Reliability and recovery targets | What downtime and data loss has the business accepted, in writing? |
| RE:05 | Redundancy at different levels | Is every critical flow free of single points of failure? |
| RE:06 | Timely, reliable scaling | Does scaling react before users notice, without manual steps? |
| RE:07 | Self-preservation and self-healing | Does the app degrade gracefully when a dependency is slow? |
| RE:08 | Chaos engineering tests | Have we injected the failures from RE:03 and measured recovery? |
| RE:09 | Tested disaster recovery plans | When did we last run the DR plan end to end? |
| RE:10 | Health measurement | Which indicator tells us a critical flow is unhealthy? |

The third column is mine: one question per item. "We don't know" is the most useful answer.

## How do you run an Azure reliability review step by step?

Start with the business, not the resources. RE:02 and RE:04 come first, because every later decision depends on flow criticality and accepted failure.

1. **Rate the flows (RE:02).** List flows such as checkout, payroll or sign-in and give each a criticality level.
2. **Set targets (RE:04).** For each critical flow, agree on a recovery time and an acceptable data loss window with the business owner.
3. **Map dependencies (RE:03).** List every service each flow calls, including identity, DNS and third-party APIs, and what happens when each fails. Remove components no flow needs (RE:01).
4. **Check redundancy and scaling (RE:05, RE:06).** Compare the deployment against the targets: zones, regions, instance counts and autoscale rules.
5. **Check self-healing (RE:07).** Look for retries with backoff, timeouts and circuit breakers, so a slow tier doesn't trigger a retry storm in the next one.
6. **Test (RE:08, RE:09).** Inject faults and run the DR plan, then compare the measured recovery with RE:04.
7. **Measure (RE:10).** Define health indicators per flow and keep the data long enough for post-incident analysis.

My recommendation: limit the first review to one critical flow.

## How do you find single-zone and single-region workloads in Azure?

Inventory where your resources run, then check each critical component's zone configuration in its service documentation. A component that runs in one region, or in one zone, is a candidate single point of failure for RE:05.

Microsoft's guidance is direct: production workloads should be configured to use multiple availability zones if their region supports them. A zonal resource is deployed to a single zone you select and doesn't automatically survive a zone outage. A zone-redundant resource is replicated or distributed across zones by the service. The details are in [Azure availability zones explained](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/).

For the region inventory, [Azure Resource Graph](https://www.m365.fm/entity/azure-resource-graph/) is the fastest start. This query from Microsoft Learn counts virtual machines per region:

```kusto
Resources
| where type =~ 'Microsoft.Compute/virtualMachines'
| summarize count() by location
```

Change the type filter to the services behind your critical flows. Zone settings are service-specific, so one generic query is no proof of zone resilience.

My rule of thumb: circle every customer-facing component that appears in exactly one region with no zone redundancy. Review that short list first.

## When do availability zones stop being enough?

Availability zones protect against failures inside a region, not against the loss of the whole region. Microsoft states that zones don't protect against a full-region outage and suggests considering a solution that is both multiregion and multi-zone for mission-critical workloads.

| Criticality of the flow | Minimum design I'd accept | What still breaks it |
|---|---|---|
| Low (internal, can wait) | One region, tested backup and restore | Region outage, until restore completes |
| High (revenue or customer-facing) | Zone-redundant in one region | Full-region outage |
| Mission-critical | Multi-zone in two regions, tested failover | Shared dependencies such as identity or DNS misconfiguration |

The table is my own decision aid, not a Microsoft tier list. For multiregion design, see [how to design for an Azure region outage](https://www.m365.fm/community/u/mirko-p/blog/azure-region-outage-resilient-architecture/).

If compliance rules out a second region, Microsoft recommends in-region redundancy together with backup and restore procedures, for example using Azure Backup.

## How do you prove an Azure design is resilient?

You prove it by testing, which is what RE:08 and RE:09 require. RE:08 asks you to apply chaos engineering principles to verify that the workload withstands faults, scales under demand and recovers within your defined targets. RE:09 asks for DR plans that are structured, tested and documented and cover all components and the system as a whole.

[Azure Chaos Studio](https://www.m365.fm/entity/azure-chaos-studio/) is Microsoft's managed service for chaos engineering. It injects faults against Azure resources in a controlled, time-bounded way to simulate disruptions such as resource unavailability or sudden load. Use your RE:03 failure list as the test plan.

Then close the loop with RE:10. Microsoft asks you to track uptime and reliability indicators across components and critical flows and keep that data available for detection, response and post-incident analysis. If your first signal of an outage is a customer complaint, RE:10 is not met.

## What are the most common gaps in an Azure reliability review?

The most common gaps I see are organizational, not technical:

- **No agreed targets.** Without RE:04, nobody can say whether a design is good enough.
- **Security treated separately.** An identity misconfiguration or an attack can take a redundant workload offline just as well as a datacenter failure.
- **Scaling tested only at average load.** RE:06 asks for scaling based on actual or predicted usage, including peaks.
- **DR plans that exist only on paper.** RE:09 says tested, and a plan nobody ran is a guess.

## Sources

- [Design review checklist for Reliability, Microsoft Learn](https://learn.microsoft.com/azure/well-architected/reliability/checklist)
- [Reliability design principles, Microsoft Learn](https://learn.microsoft.com/azure/well-architected/reliability/principles)
- [What are availability zones?, Microsoft Learn](https://learn.microsoft.com/azure/reliability/availability-zones-overview)
- [Explore your Azure resources with Resource Graph, Microsoft Learn](https://learn.microsoft.com/azure/governance/resource-graph/concepts/explore-resources)
- [Complete an Azure Well-Architected Review assessment, Microsoft Learn](https://learn.microsoft.com/azure/well-architected/design-guides/implementing-recommendations)
- [Chaos engineering and resilience in Azure, Microsoft Learn](https://learn.microsoft.com/azure/chaos-studio/chaos-studio-chaos-engineering-overview)
