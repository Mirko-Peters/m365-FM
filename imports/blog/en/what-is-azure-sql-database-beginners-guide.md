---
title: "What Is Azure SQL Database? Tiers, Pricing Models and Limits"
summary: "What is Azure SQL Database? A beginner's guide to choosing vCore or DTU, the right service tier, serverless and elastic pools, plus the backup, availability and security defaults you should know."
status: approved
publish: true
author: mirko-p
date: 2026-12-03
render: v2
topics: [azure-sql-database, azure-sql-elastic-pool, azure-sql-managed-instance, sql-server, azure-hybrid-benefit]
video: Az5P0RBR8gw
video_title: "Azure SQL Database Explained: The Ultimate Beginner's Guide"
video_date: 2026-11-24
keypoints:
  - "Azure SQL Database is a fully managed PaaS database. Microsoft patches the engine and OS, takes backups and handles failover."
  - "Microsoft recommends the vCore purchasing model. Only vCore offers serverless and Azure Hybrid Benefit, and you can convert from DTU online."
  - "Serverless runs in General Purpose and Hyperscale. Auto-pause is generally available in General Purpose and in preview for Hyperscale."
  - "Automatic backups are kept 7 days by default, configurable up to 35 days (Basic: 7), with long-term retention up to 10 years."
  - "Zone redundancy is not available on the DTU Basic and Standard tiers."
  - "A new logical server blocks all access to its public endpoint until you add firewall rules or private access."
faq:
  - q: "What is Azure SQL Database in simple terms?"
    a: "It is a relational database that Microsoft runs for you in Azure. It uses the SQL Server database engine, always on the latest stable version. Microsoft handles patching, backups, replication and failover. You still design the schema, tune queries and indexes, choose the size and control who can connect."
  - q: "Should I choose the vCore or the DTU model?"
    a: "Microsoft recommends vCore. It lets you pick compute and storage separately and is the only model with serverless, Hyperscale and Azure Hybrid Benefit (which doesn't apply to Hyperscale). DTU bundles compute, memory and I/O into one number in the Basic, Standard and Premium tiers. You can convert between the models online."
  - q: "Is there a free version of Azure SQL Database?"
    a: "Yes. The free offer gives each database 100,000 vCore seconds, 32 GB of data and 32 GB of backup storage per month for the lifetime of the subscription, for up to 10 General Purpose databases per subscription. Free databases pause after 15 minutes of inactivity and have no SLA."
  - q: "How long are Azure SQL Database backups kept?"
    a: "Point-in-time restore backups are kept 7 days by default and can be set between 1 and 35 days (Basic: 1 to 7 days). For longer retention you configure long-term retention, which keeps full backups for up to 10 years. You can't download the automatic backups; export a BACPAC file if you need a copy."
  - q: "When should I use Managed Instance or a VM instead?"
    a: "Use Azure SQL Managed Instance when you migrate an existing SQL Server application that needs instance-scoped features such as SQL Agent or CLR. Use SQL Server on an Azure VM when you need operating system access or full control over the instance. For new cloud applications, Azure SQL Database is usually the simplest choice."
---

What is Azure SQL Database? It is Microsoft's fully managed relational database in Azure, a Platform-as-a-Service built on the SQL Server database engine. You create a database, connect your application with the same T-SQL and tools you already know, and Microsoft takes care of the engine, the operating system and the hardware underneath.

This guide covers the decisions a beginner actually has to make: purchasing model, service tier, serverless or provisioned, single database or pool, and which jobs stay with you.

## What Azure SQL Database is, and what you still manage

Microsoft groups three products under the Azure SQL name. Azure SQL Database is the database-as-a-service option. [Azure SQL Managed Instance](https://www.m365.fm/entity/azure-sql-managed-instance/) offers almost full SQL Server compatibility at instance level for migrations. SQL Server on an Azure VM gives you the whole server, including the operating system. In short: pick SQL Database for new cloud apps, Managed Instance for lift-and-shift of instance-dependent apps, and a VM when you need the OS.

Every database lives on a **logical server**. It is not a machine you manage but an administrative container for logins, firewall rules, auditing and failover groups, and it lives in one Azure region.

Here is who does what:

| Microsoft handles | You handle |
|---|---|
| Patching SQL and the operating system | Schema design, indexes and query tuning |
| Automatic backups and replication | Choosing tier, size and when to scale |
| Failure detection and failover | Network access, logins and permissions |
| Engine upgrades and infrastructure | Retry logic in the application for maintenance events |

Patching is generally not noticeable, but only if your application retries transient connection errors.

## vCore or DTU: the two purchasing models

**DTU** bundles compute, memory and I/O into one number, sold in three tiers: Basic, Standard and Premium. The catch: Basic, S0, S1 and S2 provide less than one vCore of CPU, and Microsoft recommends S3 or higher for CPU-heavy workloads.

**vCore** lets you choose vCores, memory and storage separately. It is the recommended model and the only one that offers serverless, the Hyperscale tier and [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/) for existing SQL Server licenses. Azure Hybrid Benefit doesn't apply to Hyperscale, because Hyperscale has no SQL license fee. Existing Hyperscale single databases with provisioned compute keep it only until the end of December 2026, so plan for the higher price now.

You are not locked in. Converting from DTU to vCore is an online operation, so the application stays up, and you can convert back.

My recommendation: start new projects on vCore. The extra knobs are worth it, and you avoid a later migration just to get serverless or Hybrid Benefit.

## Service tiers compared

| Tier | Model | Max storage (single DB) | Availability | Good for |
|---|---|---|---|---|
| General Purpose | vCore | 4 TB | Remote storage, zone redundancy optional | Most everyday workloads on a budget |
| Business Critical | vCore | 4 TB | Three replicas, one free read replica | High transaction rates, 1-2 ms latency |
| Hyperscale | vCore | 128 TB | 0-4 HA replicas, plus up to 30 named replicas | Large or fast-growing OLTP; Microsoft recommends it for new OLTP/HTAP apps |
| Basic | DTU | 2 GB | No zone redundancy | Learning and tiny apps |
| Standard | DTU | 250 GB (S0-S2) to 1 TB | No zone redundancy | Light production workloads |
| Premium | DTU | 4 TB | Local storage, zone redundancy optional | Busy OLTP, In-memory OLTP |

My recommendation: start with General Purpose (serverless for dev/test). Move to Hyperscale when you expect growth beyond a few TB or need read scale-out, and to Business Critical only when latency or In-memory OLTP justifies the price. Microsoft recommends Hyperscale for new OLTP apps, but General Purpose has the lower entry cost and its serverless auto-pause is generally available.

Microsoft's tier comparison puts Business Critical at roughly 2.7 times the cost of General Purpose, because of its extra replicas. In return you get local SSD storage and a read replica at no extra charge, useful for reporting queries.

## Serverless and the free offer

Within vCore you choose **provisioned** compute (fixed size, billed per hour) or **serverless** (scales automatically, billed per second of compute used). Serverless runs in General Purpose and Hyperscale, not in Business Critical or the DTU model. Auto-pause is generally available in General Purpose and still in preview for Hyperscale. The default auto-pause delay is 60 minutes; while paused, you pay only for storage.

My rule of thumb: serverless for dev, test and databases that sit idle for hours. Provisioned for anything used all day or that can't tolerate a slow first query after a pause.

To learn without a bill, use the free offer: per database, 100,000 vCore seconds, 32 GB of data and 32 GB of backup storage each month, for up to 10 General Purpose databases per subscription. The real decision is what happens when a database uses up its monthly free amount: auto-pause until next month, or keep running and pay the overage at standard General Purpose serverless rates. Pick auto-pause for learning; you can't switch back from the paid option.

## Single database or elastic pool

A single database has dedicated resources. An [elastic pool](https://www.m365.fm/entity/azure-sql-elastic-pool/) lets many databases share one set of resources at one price. Microsoft's example: 20 databases whose peaks never overlap share 100 eDTUs, a 20-fold reduction in DTUs and a 13-fold price reduction compared with sizing each as an S3 single database. Pools exist in both models; in vCore you size the pool in vCores instead of eDTUs.

Pools pay off for many databases with low average use and short spikes at different times, such as one database per customer in a SaaS app. Databases with steady medium to high load should not share a pool. They compete for the same resources.

## Backups, high availability and security defaults

Backups run automatically:

- Schedule: full weekly, differential every 12 or 24 hours, log about every 10 minutes.
- Point-in-time restore: 7 days by default, 1-35 days configurable (Basic: up to 7).
- Long-term retention: up to 10 years, but only if you configure it.
- Storage: geo-redundant by default (the portal's Development preset uses locally redundant storage), and only geo-redundant backups allow geo-restore.

Two gotchas: you can't download automatic backups, so export a BACPAC instead. And a deleted database keeps its backups until retention expires, and that storage is still billed.

Zone redundancy is available in General Purpose, Business Critical, Hyperscale and Premium, but not in Basic or Standard. If a datacenter failure must not take you down, that rules out the cheap DTU tiers.

On security, the safe settings are mostly the defaults. A new logical server blocks all access to its public endpoint until you add firewall rules or set up private access (private endpoint or virtual network rules). Transparent data encryption is on for every new database. Be careful with "Allow Azure services and resources to access this server": Microsoft warns it admits connections from all Azure services, including other customers' subscriptions. Prefer private endpoints or virtual network rules.

## Azure SQL Database: a quick decision checklist

- Choose vCore over DTU for new projects.
- Use an elastic pool only for many spiky databases whose peaks don't overlap.
- Leave "Allow Azure services and resources" off and use private endpoints.

## Related

- [Azure SQL Database](https://www.m365.fm/entity/azure-sql-database/)
- [SQL Server](https://www.m365.fm/entity/sql-server/)

## Sources

- [What is Azure SQL Database? (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/sql-database-paas-overview)
- [Compare vCore and DTU-based purchasing models (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/purchasing-models)
- [vCore purchasing model: service tiers (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/service-tiers-sql-database-vcore)
- [DTU-based purchasing model (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/service-tiers-dtu)
- [Serverless compute tier for Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/serverless-tier-overview)
- [Hyperscale secondary replicas (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/service-tier-hyperscale-replicas)
- [Resource limits for single databases using the DTU purchasing model (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/resource-limits-dtu-single-databases)
- [Azure SQL Database free offer (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/free-offer)
- [Elastic pools in Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/elastic-pool-overview)
- [Automated backups in Azure SQL Database (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/automated-backups-overview)
- [Availability through local and zone redundancy (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/high-availability-sla-local-zone-redundancy)
- [What is a logical server in Azure SQL Database? (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/logical-servers)
- [Azure SQL Database IP firewall rules (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/firewall-configure)
- [Transparent data encryption (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/database/transparent-data-encryption-tde-overview)
- [What is Azure SQL? (Microsoft Learn)](https://learn.microsoft.com/azure/azure-sql/azure-sql-iaas-vs-paas-what-is-overview)
