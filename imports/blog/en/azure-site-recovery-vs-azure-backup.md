---
title: "Azure Site Recovery vs Azure Backup: Differences and When to Use"
summary: "Azure Site Recovery vs Azure Backup: Site Recovery keeps workloads running through replication and failover, Backup keeps data restorable. When to use each."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [azure-site-recovery, azure-backup, disaster-recovery, recovery-time-objective, ransomware, immutable-backup]
video: xTVYMUF0HB4
video_title: "Azure Site Recovery   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Site Recovery provides continuous replication, failover and failback so workloads keep running when a site or region goes down."
  - "Azure Backup is a policy-based service that keeps data restorable at the level of files, disks, databases or full workloads."
  - "Microsoft Learn: Azure Backup focuses on data protection, while disaster recovery and failover orchestration belong to Azure Site Recovery."
  - "Site Recovery creates a crash-consistent recovery point every 5 minutes, and the oldest usable recovery point is 15 days with managed disks."
  - "Every protected instance incurs no Site Recovery charges for the first 31 days, but storage, data transfer and compute can still be billed."
  - "Site Recovery replicates whatever is on the disk, so long-term retention and clean restore points come from Azure Backup, soft delete and immutable vaults."
  - "My rule of thumb: Backup for every workload, Site Recovery only for workloads whose downtime has a real business cost."
faq:
  - q: "Can Azure Site Recovery replace Azure Backup?"
    a: "No. Microsoft Learn positions Azure Backup for data protection and Site Recovery for disaster recovery and failover orchestration. Site Recovery keeps recovery points for at most 15 days with managed disks, so it can't cover long-term retention, audits or restoring a single file from months ago."
  - q: "Does a disaster recovery drill with Site Recovery cost extra?"
    a: "Microsoft's FAQ says there is no separate cost for a disaster recovery drill. You pay compute charges for the VM that the test failover creates, so clean up the test failover as soon as validation is done."
  - q: "Is Azure Site Recovery really free for 31 days?"
    a: "The Site Recovery service fee is waived for the first 31 days of each protected instance. Azure Storage, storage transactions, data transfer, the cache storage account and the compute of a recovered VM can still be charged in that period."
  - q: "Which workloads can Azure Site Recovery protect?"
    a: "Azure VMs between regions, on-premises VMware VMs, Hyper-V VMs, physical Windows and Linux servers, Azure Stack VMs and AWS Windows instances to Azure. Replication is continuous for Azure and VMware VMs and as low as 30 seconds for Hyper-V."
  - q: "Do I need both services for a single critical VM?"
    a: "For a mission-critical VM, yes in my view. Site Recovery gets the workload running in another region within a short recovery time, and Azure Backup gives you older, protected restore points when the problem is deleted or encrypted data rather than a lost site."
---

Azure Site Recovery vs Azure Backup comes down to what you need back after an incident: Site Recovery keeps a running workload available by replicating whole machines to another site and failing over, while Azure Backup keeps data restorable from point-in-time copies. Microsoft treats them as complementary parts of one business continuity and disaster recovery (BCDR) strategy, not as alternatives. The short answer: use Azure Backup for every workload, and add Site Recovery only where downtime has a real business cost.

## What is the difference between Azure Site Recovery and Azure Backup?

Azure Site Recovery (ASR) is a disaster recovery service; Azure Backup is a data protection service. Microsoft Learn says it directly: "Azure Backup focuses on data protection (backup and restore). For disaster recovery and failover orchestration, use Azure Site Recovery."

Site Recovery "provides infrastructure resiliency for your business-critical workloads by providing continuous replication, failover, and recovery capabilities." It copies the operating system, applications and data of a machine to a secondary location, so the replica can take over. Azure Backup is "a centralized, policy-based solution to back up workloads across Azure and on-premises environments without the need to deploy or manage backup infrastructure."

The video puts it well: backup is the spare tire, Site Recovery is a second car that is already running. For a full introduction to the backup side, read [What is Azure Backup?](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-backup-workloads-vaults-security/).

## Azure Site Recovery vs Azure Backup: side-by-side comparison

The two services differ in purpose, recovery unit, retention and the threats they cover.

| Criterion | Azure Site Recovery | Azure Backup |
|---|---|---|
| Purpose | Keep apps and workloads running during outages | Keep data safe and restorable |
| What you recover | The whole machine, failed over to a replica | Files, disks, databases or full workloads |
| Replication or copy frequency | Continuous for Azure VMs and VMware VMs, as low as 30 seconds for Hyper-V | Scheduled by backup policy |
| History | Oldest usable recovery point: 15 days (managed disks), 3 days (unmanaged); default policy keeps 1 day | Short- and long-term retention, including a vault-archive tier for compliance |
| Ransomware and accidental deletion | Not designed for it; replicates current disk state | Soft delete and immutable backup protect recovery points |
| Typical trigger | Site, region or datacenter outage | Deleted file, corrupted database, encrypted data, audit request |

My rule of thumb: if the question is "how fast are we running again?", think Site Recovery. If the question is "can we get the data from last Tuesday?", think Azure Backup.

## When should you use Azure Site Recovery?

Use Site Recovery for workloads where downtime itself costs money, trust or patient safety, and where restoring from backup would take too long. Typical candidates are line-of-business apps, order systems and databases behind customer-facing services.

Site Recovery covers these replication scenarios, according to Microsoft Learn:

- Azure VMs from one Azure region to another, or from an Azure Extended Zone to its connected region.
- On-premises VMware VMs, Hyper-V VMs, physical Windows and Linux servers and Azure Stack VMs to Azure.
- AWS Windows instances to Azure.
- On-premises VMware, Hyper-V (managed by System Center VMM) and physical servers to a secondary site.

You can run planned failovers with zero data loss for expected outages and unplanned failovers "with minimal data loss, depending on replication frequency." Once the primary site is available again, you can fail back to it. One limit to know: failback from Azure to an on-premises physical server isn't supported; you can only fail back to a VMware VM.

For Azure Virtual Desktop the trade-offs look different again. I covered them in [Disaster recovery for Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/disaster-recovery-for-azure-virtual-desktop-options-and-trade-offs/).

## When is Azure Backup enough?

Azure Backup is enough when the workload can be down for hours without serious damage and you mainly need data back. It is also the only one of the two that answers retention and audit questions.

Backup restores at different levels: files, disks, databases or full workloads. Site Recovery has no item-level restore; it brings back the whole machine. Backup also protects a wider range of workloads, including SQL Server, SAP HANA, Azure Files, Blobs and AKS, not just VMs.

My recommendation: start every server with Azure Backup. Add Site Recovery only after the business has named a recovery time objective that a restore can't meet. The [RTO and RPO entity page](https://www.m365.fm/entity/recovery-time-objective/) explains both terms.

## Does Azure Site Recovery protect against ransomware?

No, not on its own. Site Recovery replicates what is on the disk, and Microsoft's FAQ notes that "Site Recovery doesn't intercept replicated data." If encrypted files reach the disk, they reach the replica too.

The default policy keeps one day of history, and the oldest usable point is 15 days with managed disks. Ransomware often sits undetected longer than that. Azure Backup, by contrast, is built for this case: soft delete retains deleted backup data against "accidental or malicious deletion," and immutable backup "locks recovery points to prevent modification or deletion."

In short: treat Site Recovery as your answer to a lost site and Azure Backup with an immutable vault as your answer to a compromised one.

## How do Azure Site Recovery and Azure Backup costs compare?

Site Recovery is a paid service on top of storage, while Backup costs mainly depend on protected data and retention. Check the Azure pricing calculator for your region.

From the Site Recovery FAQ:

- Every protected instance incurs no Site Recovery charges for the first 31 days.
- During those 31 days you may still pay for Azure Storage, storage transactions, data transfer and the cache storage account.
- A disaster recovery drill has no separate cost, but the VM created by the test failover incurs compute charges.

A common mistake is replicating every VM. Replicate only workloads that need minutes, not hours, to come back, and back up the rest.

## Should you use Azure Site Recovery and Azure Backup together?

Yes, for mission-critical workloads, because each service covers a failure the other misses. Site Recovery brings the workload back in another region when a site is lost. Azure Backup gives you older, protected restore points when data is deleted, corrupted or encrypted.

## How do you make sure Site Recovery failover works?

A replica alone doesn't guarantee recovery. You need a tested recovery plan.

- **Recovery plans** group machines and sequence the failover of multi-tier apps, with optional scripts, manual actions and Azure Automation runbooks.
- **Test failovers** let you run disaster recovery drills "without affecting ongoing replication."
- **App-consistent recovery points** capture disk data, data in memory and transactions in process, which matters for databases.

My recommendation: order the plan as database first, then application tier, then web front end. Write down who triggers failover and who updates DNS, and run a drill at least twice a year. More background is on the [Azure Site Recovery entity page](https://www.m365.fm/entity/azure-site-recovery/).

## Sources

- [About Site Recovery (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview)
- [Azure Site Recovery general questions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-faq)
- [What is Azure Backup? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/backup/backup-overview)
- [Backup and disaster recovery for Azure managed disks (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/backup-and-disaster-recovery-for-azure-iaas-disks)
