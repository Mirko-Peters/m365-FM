---
title: "Azure Migrate Planning: Discover, Assess, Then Move in Waves"
summary: "Azure Migrate planning in four steps: discover servers, run performance-based assessments, map dependencies, then move workloads in small, ordered waves."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-migrate, cloud-migration, migration-wave, azure-hybrid-benefit, vmware, azure-database-migration-service]
video: yMjVM1P8UkE
video_title: "Azure Migrate Tutorial: How to Plan Your Cloud Move for Free"
video_date: 2026-11-23
keypoints:
  - "Azure Migrate is now called Azure Catalyst. Microsoft Learn describes it as a free service to discover, assess, plan and migrate workloads to Azure."
  - "Discovery uses the Azure Catalyst appliance (recommended), the Azure Catalyst Collector for a one-time snapshot, or an imported inventory file."
  - "One appliance discovers up to 10,000 VMware servers across 10 vCenter Servers, 5,000 Hyper-V servers on 300 hosts, or 1,000 physical servers."
  - "Assessments run readiness, then sizing, then cost. A server that fails readiness is marked unsuitable and gets no size or cost estimate."
  - "Agentless dependency analysis is Microsoft's recommended way to find servers that must move together, with no agents on the servers."
  - "Microsoft recommends agentless replication for VMware and Hyper-V and agent-based replication for physical servers and other clouds."
  - "My rule of thumb: never move a server before dependency data has run long enough to cover a full business cycle."
faq:
  - q: "Is Azure Migrate really free?"
    a: "Microsoft Learn calls the service free for discovery, assessment, migration planning and migration with the in-product tools. Partner tools that plug into the hub might charge for their services. The free statement covers the service itself, not the Azure resources you run after the move."
  - q: "What happened to Azure Migrate Classic and agent-based dependency analysis?"
    a: "Agent-based dependency analysis only works in the classic view, which Microsoft has scheduled for deprecation by the end of 2026. You can't onboard new servers for it. Use agentless dependency analysis in the new experience instead."
  - q: "How long should performance data be collected before I trust an assessment?"
    a: "Microsoft doesn't set one fixed duration, but performance history is the window the assessment evaluates. Collect data across your busiest periods, such as month-end, so the percentile reflects real load. Short history is one reason to raise the comfort factor."
  - q: "Can Azure Migrate assess SQL Server and web apps, not only VMs?"
    a: "Yes. There are four assessment types: Azure VM, Azure SQL, Azure App Service and Azure VMware Solution. SQL Server instances can target SQL Server on an Azure VM, Azure SQL Managed Instance or Azure SQL Database."
  - q: "Does Azure Migrate build my migration waves for me?"
    a: "Treat it as the data source, not the planner. Microsoft's Cloud Adoption Framework lists Azure Migrate for dependency discovery and readiness and Azure Boards for managing waves. The Azure Catalyst agent (preview) can generate planning-level recommendations from your project data, but the sequence is still your decision."
---

Azure Migrate planning follows four steps: discover every server with the appliance, run performance-based assessments for readiness, size and cost, map dependencies so connected servers move together, then migrate in small, ordered waves. Microsoft has renamed the service to Azure Catalyst, but free discovery and assessment work the same way and should come before any move.

| Step | What you use | What you get |
|---|---|---|
| 1. Discover | Azure Catalyst appliance, Collector or import | Server inventory with configuration and performance data |
| 2. Assess | Azure VM, Azure SQL, Azure App Service or Azure VMware Solution assessment | Readiness, recommended size and monthly cost estimate |
| 3. Map dependencies | Agentless dependency analysis | Groups of servers that must move together |
| 4. Plan waves | Assessment and dependency data, Cloud Adoption Framework guidance | Ordered waves, simple workloads first |

The hard part of a migration happens before anyone touches the Azure portal. Most failed moves I've seen weren't caused by replication errors. They were caused by a server nobody knew about or a dependency nobody mapped. This guide covers each planning step with the numbers Microsoft documents and the decisions you still have to make yourself.

## What is Azure Migrate, and why is it now called Azure Catalyst?

Azure Catalyst (formerly Azure Migrate) is a free Microsoft service that helps you decide on, plan and execute a migration to Azure. It covers servers, databases, web apps, virtual desktops and large offline data transfers with Azure Data Box.

Microsoft Learn now titles the overview "What is Azure Catalyst (formerly Azure Migrate)?". The planning assistant formerly called Azure Copilot Migration Agent is now the Azure Catalyst agent (preview). Most people still search for "Azure Migrate", and the documentation URLs still use that name, so expect both terms for a while.

The hub groups the tools by job: Discovery and Assessment, Migrate and Modernize, Data Migration Assistant, [Azure Database Migration Service](https://www.m365.fm/entity/azure-database-migration-service/), App Service Migration Assistant and Azure Data Box. Partner tools from Carbonite, Cloudamize, Corent, Device42, RackWare, Turbonomic, Zerto and others plug into the same hub. Movere is retired.

## How does Azure Migrate discovery work?

Discovery replaces memory with data. You deploy the Azure Catalyst appliance, a lightweight virtual appliance in your datacenter that continuously sends configuration and performance data to Azure.

Three discovery options exist:

- **Appliance (recommended):** continuous collection, needed for performance-based sizing and agentless dependency analysis.
- **Azure Catalyst Collector:** a quick snapshot discovery without continuous Azure connectivity, useful for air-gapped or locked-down networks.
- **Import:** upload an existing inventory when you already keep a reliable list.

| Source | Servers per appliance | Connection limit |
|---|---|---|
| VMware | up to 10,000 | up to 10 vCenter Servers |
| Hyper-V | up to 5,000 | up to 300 Hyper-V hosts |
| Physical | up to 1,000 | n/a |

An appliance registers with a single project, and a project can hold several appliances, so a large estate simply gets more appliances.

## How does an Azure Migrate assessment calculate readiness, size and cost?

An assessment answers three questions in a fixed order: is the workload ready for Azure, what size should it be, and what will it cost per month. A server that fails readiness is marked unsuitable, and Azure Catalyst skips sizing and cost for it.

There are four assessment types: Azure VM, Azure SQL, Azure App Service and Azure VMware Solution. For sizing you choose between **as-is** sizing, which copies the current configuration, and **performance-based** sizing, which uses measured utilization.

Performance-based sizing works from samples. According to Microsoft's assessment documentation, the appliance takes a sample every 20 seconds on VMware, every 30 seconds on Hyper-V and every 5 minutes on physical servers, and keeps the peak value per data point. Over the performance history you choose, it sorts the data points and picks the percentile you selected. The 95th percentile ignores outliers; the 99th keeps them.

The **comfort factor** is a buffer on CPU, memory, disk and network sizing. Microsoft's example: a 10-core VM at 20% utilization normally maps to two cores; with a comfort factor of 2.0 it maps to four.

For cost, you pick pay-as-you-go or an Enterprise Agreement (EA) subscription. You can model one-year or three-year reservations or savings plans (one option per assessment) and turn on [Azure Hybrid Benefit](https://www.m365.fm/community/u/mirko-p/blog/azure-hybrid-benefit-for-windows-how-it-lowers-vm-cost/), which removes Windows and SQL license costs from the estimate. A separate **business case** compares on-premises and Azure total cost of ownership year over year.

My recommendation: use performance-based sizing with the 95th percentile, and rerun the assessment before each wave. Microsoft states every assessment is a point-in-time snapshot that changes as performance data and configuration change.

## How does dependency analysis prevent outages?

Dependency analysis shows which servers talk to each other, so you can group them into applications and move them together. Microsoft says this helps ensure nothing is left behind and avoids surprise outages after migration.

Agentless dependency analysis is the recommended approach. No agents go on the servers; the appliance polls TCP connection data every five minutes and sends it to Azure every six hours. It works for VMware, Hyper-V, physical servers and servers in AWS or GCP. Agent-based dependency analysis only exists in the classic view, which is scheduled for deprecation by the end of 2026.

My rule of thumb: let dependency data run across at least one month-end before you lock a wave. Batch jobs and reporting connections often show up only then.

## Should you use agentless or agent-based migration?

Use agentless replication for VMware and Hyper-V unless a blocker applies; use agent-based replication for everything else. Agentless VMware replication relies on vSphere snapshots and Changed Block Tracking; on Hyper-V, providers run on the hosts, not inside the VMs.

Microsoft lists four reasons to choose agent-based replication with the Replication appliance and Mobility service agent:

1. Agentless prerequisites aren't met, for example no snapshots, no CBT or restricted vCenter API access.
2. The guest operating system isn't supported by agentless hydration.
3. Disk or boot configurations, such as certain passthrough disks, need agent-based support.
4. The source isn't VMware or Hyper-V: physical, bare-metal, other hypervisors, AWS or GCP.

## How do you plan migration waves with Azure Migrate?

A migration wave is a group of workloads you migrate together. Microsoft's [Cloud Adoption Framework](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/) states that iterative wave planning delivers better outcomes than rigid, comprehensive plans.

Build waves from your assessment and dependency data:

- Group workloads that share databases, APIs, authentication services or network connections. When unsure, keep them together.
- Start with simpler, lower-risk workloads and move non-production before production.
- Add one or two complex workloads to each early wave to surface hard problems while stakes are low.
- Schedule critical systems after you've shown initial success.
- Plan the next wave while the current one runs.

The Azure Catalyst agent (preview) can generate planning-level recommendations from your project data, but the order and the go/no-go decisions stay with your team. More on wave sequencing: [migration waves](https://www.m365.fm/entity/migration-wave/).

## Sources

- https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview
- https://learn.microsoft.com/en-us/azure/migrate/migrate-appliance
- https://learn.microsoft.com/en-us/azure/migrate/concepts-assessment-overview
- https://learn.microsoft.com/en-us/azure/migrate/concepts-assessment-calculation?view=migrate-classic
- https://learn.microsoft.com/en-us/azure/migrate/how-to-build-a-business-case?view=migrate
- https://learn.microsoft.com/en-us/azure/migrate/concepts-dependency-visualization
- https://learn.microsoft.com/en-us/azure/migrate/server-migrate-overview
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/plan-migration
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migrate/migration-wave-planning
