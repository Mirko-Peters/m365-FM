---
title: "What Is the Azure Well-Architected Framework? The Five Pillars"
summary: "The Azure Well-Architected Framework is Microsoft's design framework for one workload: the five pillars, their trade-offs, the free Review and how to apply it."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [azure-well-architected-framework, azure-advisor, cloud-adoption-framework, cloud-cost-optimization, azure]
video: EU9LXg6hhbA
video_title: "Azure Well Architected Framework – Simply Explained"
video_date: 2026-12-02
keypoints:
  - "The Azure Well-Architected Framework is a design framework that improves the quality of one workload, not a product you switch on or a certification."
  - "Its five pillars are Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency."
  - "Read a pillar's design principles before its checklist. The principles explain why an item matters when you decide to skip it."
  - "Improving one pillar usually costs something in another, so record each trade-off as a decision."
  - "The Azure Well-Architected Review is a free questionnaire tied to the pillar checklists, and you can improve your score over time by following its recommendations."
  - "Azure Advisor score breaks into five category scores that represent the five pillars."
faq:
  - q: "What is the Azure Well-Architected Framework in simple terms?"
    a: "It is Microsoft's design framework for improving the quality of a single Azure workload. It groups guidance into five pillars: Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency. Each pillar has design principles, a checklist and documented trade-offs."
  - q: "What counts as a workload?"
    a: "Microsoft Learn defines a workload as a collection of application resources, custom code, AI models, data and supporting infrastructure that work together to achieve defined business outcomes. A customer portal with its database, identities and monitoring is one workload."
  - q: "Does the Well-Architected Review cost anything?"
    a: "No. Microsoft Learn says the Azure Well-Architected Review is offered at no charge. You need to sign in to get personalized recommendations and to export results to a CSV file."
  - q: "Do I have to follow every checklist item?"
    a: "No. No workload scores perfectly on all five pillars, and improving one pillar usually costs something in another. Read the design principles first so you know why an item matters when you decide to skip it, and record each trade-off you accept as a decision."
  - q: "Is the Well-Architected Framework the same as the Cloud Adoption Framework?"
    a: "No. The Well-Architected Framework works on one workload at a time. Microsoft points readers who want centralized controls for a portfolio of workloads to the Cloud Adoption Framework."
---

The [Azure Well-Architected Framework](https://www.m365.fm/entity/azure-well-architected-framework/) is Microsoft's design framework for one question: is this workload built and run well enough for what the business needs? It isn't a service you turn on and it isn't a compliance badge. It is a set of principles, checklists and trade-offs, grouped into five pillars, that you apply to a single workload such as a customer portal or an order system.

This guide covers what the framework contains, how the pillars pull against each other, and how to run a first review. If you are unsure whether you need this or the Cloud Adoption Framework, read [Azure CAF vs WAF](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/) first. I won't repeat that comparison here.

## What does the Azure Well-Architected Framework cover?

Microsoft Learn describes the framework as a design framework that improves the quality of a workload. A workload is "a collection of application resources, custom code, AI models, data, and supporting infrastructure that function together to achieve defined business outcomes." So a web app alone is not the workload. The web app, its database, its identities, its monitoring and the team that runs it are.

Microsoft structures the framework in four layers:

- **Pillars.** Each has design principles, a checklist, key design strategies, trade-offs, design patterns and a maturity model.
- **Workloads.** Guidance for specific workload classes, with review tools to assess production readiness.
- **Service guides.** Recommended configurations for individual Azure services such as Virtual Machines, Azure SQL Database or Azure Firewall.
- **Design guides.** Prescriptive guidance on one specific practice or choice, showing how strategies interact across pillars.

Microsoft also says plainly where the framework stops. If you want to improve a portfolio of workloads through centralized controls, the [Cloud Adoption Framework](https://www.m365.fm/entity/cloud-adoption-framework/) is the better fit.

## What are the five pillars of the Azure Well-Architected Framework?

Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency. Each pillar has design principles, a checklist and documented trade-offs.

| Pillar | Workload concern | Microsoft's principle in one line |
|---|---|---|
| Reliability | Resiliency, availability, recovery | Design for business requirements, resilience, recovery and operations, while keeping it simple |
| Security | Data protection, threat detection and mitigation | Protect confidentiality, integrity and availability: manage identities and access, segment components, use encryption, monitor workload security |
| Cost Optimization | Cost modeling, budgets, reducing waste | Optimize on usage and rate utilization while keeping a cost-efficient mindset |
| Operational Excellence | Observability, DevOps practices | Streamline operations with standards, monitoring and safe deployment practices |
| Performance Efficiency | Scalability, load testing | Scale horizontally, test early and often, and monitor the health of the solution |

Each pillar breaks its principle into named design principles. Reliability has five, ending with "keep it simple". Its resilience principle sets a clear bar: the workload must keep working with full or reduced functionality when something fails.

My recommendation: read the design principles before the checklists. The principles tell you *why* a checklist item matters, and that is what you need when you decide to skip one.

## How do the pillars trade off against each other?

No workload scores perfectly on all five pillars. Microsoft documents the conflicts on a trade-offs page per pillar:

| If you push... | It can cost you... | Why, per Microsoft Learn |
|---|---|---|
| Reliability | Security | Replicas increase the workload's surface area |
| Reliability | Performance | Replication adds latency to reliable data writes |
| Cost Optimization | Reliability | Fewer backups mean fewer recovery points and more chance of data loss |
| Cost Optimization | Operational Excellence | Less log and metric volume reduces observability and leaves gaps in incident response |
| Cost Optimization | Performance | Autoscale that scales down too aggressively can leave a service unprepared for spikes |

The cost trade-offs page also gives a rule worth quoting: don't compromise on security to gain cost savings below the point of responsible and agreed-upon risk mitigation.

My rule of thumb: never write "make it cheaper" as a goal. Write "remove waste while keeping the agreed recovery and security targets." That sentence forces the targets to exist before anyone cuts.

## What is the Azure Well-Architected Review?

The Azure Well-Architected Review is a free Microsoft Learn assessment: questionnaires tied to the pillar checklists, with recommendations based on your answers. Over time, you can improve your score by following its recommendations. Sign in to get personalized recommendations and to export results to CSV or share them.

My recommendation: time-box the first session to two hours. Invite the people who build, run and pay for the workload, not just the architect. Start with the two pillars where a failure would hurt the business most and do the rest in a second session.

## How does Azure Advisor fit the pillars?

[Azure Advisor](https://www.m365.fm/entity/azure-advisor/) analyzes the configuration and usage of deployed resources. Its recommendation categories are Reliability, Security, Performance, Cost and Operational excellence. Note the naming: Advisor says "Performance" where the pillar is "Performance Efficiency". Microsoft Learn states that each Advisor score category represents one of the five pillars.

Advisor finds configuration gaps in what is running. The Review asks about decisions Advisor can't see: recovery targets, deployment process, budget ownership. Use both.

## Service guides

Service guides apply the pillars to one Azure service. The Virtual Machines guide has a section per pillar, each with a design checklist and a table of configuration recommendations. It also lists Azure Policy controls you can audit, such as allowed VM SKUs.

My rule of thumb: start with the guide for the service that holds your data. Data loss and data exposure are the hardest mistakes to undo.

## How do you apply the Well-Architected Framework to a workload?

1. **Pick one workload.** Choose something with a clear business purpose, not your whole tenant.
2. **Write down the targets.** Acceptable downtime, acceptable data loss, data sensitivity, monthly budget and expected peak demand. Keep it to one page. Illustrative example with made-up targets for a customer portal: at most 4 hours downtime, at most 15 minutes of lost data, confidential personal data, a budget of $3,000 per month, 2,000 concurrent users at peak.
3. **Run the Review** with that page in front of everyone.
4. **Check Advisor** for the workload's resource groups and add findings to the same list.
5. **Open the service guides** for the main services and compare your settings with the configuration recommendations.
6. **Build a backlog.** Give every item an owner and a priority. Record each trade-off you accept and the reason.
7. **Re-run the Review** after a major release or design change and compare scores.

My recommendation: cap the first round at about ten actions. A short list with owners gets done. For trade-offs in one real workload, see [Disaster recovery for Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/disaster-recovery-for-azure-virtual-desktop-options-and-trade-offs/).

The takeaway: write the workload's targets down first, then let the pillars show you what each decision costs.

## Sources

- [Azure Well-Architected Framework (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/what-is-well-architected-framework)
- [Azure Well-Architected Framework pillars (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/pillars)
- [Security pillar (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/security/)
- [Reliability design principles (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/reliability/principles)
- [Reliability trade-offs (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/reliability/tradeoffs)
- [Cost Optimization trade-offs (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/cost-optimization/tradeoffs)
- [Well-Architected workloads (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/workloads)
- [Service guides (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/service-guides/)
- [Virtual Machines service guide (Microsoft Learn)](https://learn.microsoft.com/azure/well-architected/service-guides/virtual-machines)
- [Azure Well-Architected Review (Microsoft Learn)](https://learn.microsoft.com/assessments/azure-architecture-review/)
- [Microsoft Assessments FAQ (Microsoft Learn)](https://learn.microsoft.com/assessments/support/)
- [Azure Advisor overview (Microsoft Learn)](https://learn.microsoft.com/azure/advisor/advisor-overview)
- [Azure Advisor score (Microsoft Learn)](https://learn.microsoft.com/azure/advisor/azure-advisor-score)
