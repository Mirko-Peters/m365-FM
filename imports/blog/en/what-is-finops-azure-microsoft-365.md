---
title: "What Is FinOps? Principles, Phases and Azure Tools Explained"
summary: "What is FinOps? A discipline where engineering, finance and business teams manage cloud spend for value. Its principles, phases and Microsoft tools explained."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [finops, microsoft-cost-management, azure-advisor, azure-reservations, azure-savings-plans, finops-foundation]
video: 8foswDm0Glg
video_title: "FinOps Simply Explained"
video_date: 2026-11-30
keypoints:
  - "FinOps is a discipline that combines financial management principles with cloud engineering and operations, built on collaboration between engineering, finance and business teams."
  - "FinOps is not a product or a single job title. The goal is value per unit of spend, not the lowest possible bill."
  - "The FinOps Framework has six principles and an iterative lifecycle of three phases: Inform, Optimize and Operate."
  - "Microsoft Cost Management is Microsoft's suite of FinOps tools for analyzing, monitoring and optimizing Microsoft Cloud costs."
  - "Azure reservations can save up to 72% and savings plans up to 65% compared to pay-as-you-go, but only for steady, predictable usage."
  - "FOCUS, the FinOps Open Cost and Usage Specification, is a common format for billing data, and Cost Management offers a FOCUS dataset."
faq:
  - q: "Do small companies need FinOps?"
    a: "Yes, but in a light form. A small team doesn't need a FinOps department. One budget with alerts, consistent tags and a short monthly review with a named owner for each action already covers the Inform and Operate phases."
  - q: "Who should own FinOps in an organization?"
    a: "The FinOps Framework recommends enabling FinOps centrally, but ownership of usage stays with the teams that create it. A small central team or FinOps practitioner sets standards and coaches, while engineering teams watch and act on their own costs."
  - q: "Does FinOps cover Microsoft 365 licenses or only Azure?"
    a: "FinOps is not limited to cloud infrastructure. According to Microsoft's summary of the FinOps Framework, its scope can include SaaS and other technology spend. Microsoft Cost Management reports are available in the Microsoft 365 admin center as well as the Azure portal, so subscriptions and licenses belong in the same review as Azure resources."
  - q: "Is Azure Advisor the same as Microsoft Cost Management?"
    a: "No. Cost Management analyzes, monitors and allocates costs. Azure Advisor gives recommendations across reliability, security, performance, cost and operational excellence. Its cost recommendations flag underused virtual machines that you can shut down or resize."
  - q: "How long does it take before FinOps shows results?"
    a: "The first pass usually finds obvious waste such as unused or oversized resources quickly. Later passes find smaller savings that take more effort. That pattern is normal and is why FinOps is an iterative practice rather than a one-time project."
---

FinOps is a discipline that combines financial management principles with cloud engineering and operations. Engineering, finance and business teams work together to get the most business value from cloud spend. It is not a tool you buy or a team you hire. It is a shared habit of seeing costs early, owning them and deciding on purpose what each part of the spend is worth.

The name is a blend of finance and DevOps. It is sometimes also called cloud cost management or cloud financial management.

## Why do cloud costs get out of control without FinOps?

FinOps exists because cloud spend is variable and decentralized. Anyone with access can create resources, and costs build up from many small decisions that nobody reviews until the invoice arrives.

A bought server had a known cost for years. Cloud usage is billed continuously, so the bill changes daily. A test VM that someone forgot after a meeting keeps running for months. Finance asks for a forecast, engineering answers with an architecture that scales on demand, and neither side sees the full picture alone.

The point of FinOps is not to cut spend at any price. Sometimes the right call is to spend more. A nightly job that finishes in 20 minutes on a larger machine can be worth more than a cheaper one that takes six hours. FinOps gives you the data to make that trade-off deliberately.

## What are the six FinOps principles?

The FinOps Framework, as summarized by Microsoft, lists six principles that work together as habits rather than rules.

| Principle | What it means in practice |
|---|---|
| Teams need to collaborate | Finance, engineering and business look at the same numbers |
| Business value drives technology decisions | Balance cost against quality, speed and capability |
| Everyone takes ownership for their technology usage | The team that builds a resource watches its cost |
| FinOps data should be accessible, timely and accurate | Cost data reaches the right people fast enough to change decisions |
| FinOps should be enabled centrally | A central team handles standards, automation and rate negotiations |
| Take advantage of the variable cost model of the cloud | Make continuous small adjustments to usage |

The principles depend on each other. If data is slow, ownership fades. If ownership is missing, the central team turns into a referee instead of a coach.

## How does the FinOps lifecycle work?

The FinOps lifecycle has three phases: Inform, Optimize and Operate. Microsoft describes FinOps as an iterative process in which every team moves through the lifecycle at its own pace, rather than a one-time project.

- **Inform** delivers cost visibility and shared accountability through allocation, benchmarking, budgeting and forecasting.
- **Optimize** reduces cloud waste and improves efficiency. Capabilities include workload optimization (using fewer or smaller resources for the same result) and rate optimization (paying a better rate for resources you need to keep).
- **Operate** defines, tracks and monitors KPIs and governance policies that align cloud and business objectives. Then the cycle starts again.

The framework uses a Crawl-Walk-Run maturity model. Microsoft recommends assessing maturity per capability instead of one global level and reevaluating it every three to six months.

The Optimize phase only works when the Inform work is done. If resources are not tagged and costs are not allocated, nobody sees their own name on the bill, and recommendations stay unused.

## Who is involved in FinOps?

FinOps involves several roles, and no single person runs it alone. Microsoft's summary of the framework names procurement, finance, leadership, business owners, product owners, engineering teams and FinOps practitioners as core stakeholders.

In short: leadership sets priorities, engineers own their usage, finance keeps the numbers honest and procurement handles contracts. The FinOps practitioner keeps them talking.

## Which Microsoft tools support FinOps in Azure and Microsoft 365?

Microsoft Cost Management is Microsoft's suite of FinOps tools for analyzing, monitoring and optimizing Microsoft Cloud costs. You can report on costs in the Azure portal, the [Microsoft 365 admin center](https://www.m365.fm/entity/microsoft-365-admin-center/) or Power BI.

| FinOps need | Microsoft tool or feature | Phase |
|---|---|---|
| Explore where money went | Cost analysis | Inform |
| Warn before overspending | Budgets with alerts | Inform / Operate |
| Catch unexpected spikes or dips | Anomaly alerts | Operate |
| Regular cost summary by email | Scheduled alerts (daily, weekly, monthly) | Inform |
| Custom dashboards and integrations | Exports, Cost Details API, Power BI | Inform |
| Split shared costs fairly | Tags, tag inheritance, cost allocation rules | Inform |
| Find unused or oversized VMs | [Azure Advisor](https://www.m365.fm/entity/azure-advisor/) cost recommendations | Optimize |
| Lower rates for steady usage | Reservations, savings plans, Azure Hybrid Benefit | Optimize |
| Compare costs across providers | FOCUS dataset | Inform |

Microsoft states that reservations can save up to 72% and savings plans up to 65% compared to pay-as-you-go. [Azure Hybrid Benefit](https://www.m365.fm/community/u/mirko-p/blog/azure-hybrid-benefit-for-windows-how-it-lowers-vm-cost/) lets you use existing Windows Server and SQL Server licenses or Red Hat and SUSE Linux subscriptions on Azure. Compare [reservations or savings plans](https://www.m365.fm/community/u/mirko-p/blog/reservations-or-savings-plans-for-avd-which-to-buy/) before you commit.

FOCUS, the FinOps Open Cost and Usage Specification, is a common format for billing data, built in collaboration with the FinOps Foundation. Cost Management provides a FOCUS dataset, so Azure data can be read in the same structure as other providers' data.

My rule of thumb: treat every discount percentage as a ceiling. A commitment for a workload you plan to shut down can cost more than it saves.

## How do you start with FinOps in your organization?

Start small: one budget, consistent tags, one alert and a monthly review with a named owner for each action. You don't need a new product to begin.

1. Agree on a tagging scheme for owner, cost center and environment, and enable tag inheritance so usage records carry subscription and resource group tags.
2. Create budgets with alerts for each team or subscription.
3. Turn on anomaly alerts so spikes become a question somebody must answer.
4. Show each team its own costs (showback) before you move budgets around (chargeback). The trade-offs are in [showback vs chargeback](https://www.m365.fm/community/u/mirko-p/blog/showback-vs-chargeback-allocating-cloud-cost-to-teams/).
5. Review Azure Advisor cost recommendations and unused Microsoft 365 licenses every month.

My recommendation: a short monthly review with two or three clear decisions beats a large quarterly audit, because the habit survives busy weeks.

## What are common FinOps mistakes?

The most common mistake is treating FinOps as pure cost cutting. When savings are the only score, teams hide spend instead of discussing it.

- **No ownership or tags:** nobody can say which project caused a charge, so fixes don't stick.
- **Buying a tool and calling it done:** software shows numbers but doesn't change behavior.
- **Keeping all work central:** engineers who never see their costs never learn to design with cost in mind.
- **Chasing the last few percent:** small optimizations while large architecture decisions go unexamined.
- **Measuring value without defining it:** teams argue about worth without an agreed outcome.

FinOps also has limits. It can't fix bad architecture or unclear ownership; it only exposes them. Cost data always describes the past, so FinOps is a practice of steering, not a switch you flip once.

## Sources

- https://learn.microsoft.com/en-us/cloud-computing/finops/overview
- https://learn.microsoft.com/en-us/cloud-computing/finops/framework/finops-framework
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management
- https://learn.microsoft.com/en-us/cloud-computing/finops/focus/what-is-focus
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/cost-allocation-introduction
- https://learn.microsoft.com/en-us/azure/advisor/advisor-overview
- https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations
