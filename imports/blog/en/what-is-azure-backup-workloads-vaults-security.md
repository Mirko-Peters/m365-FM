---
title: "What Is Azure Backup? Workloads, Vaults, Security and Costs"
summary: "What is Azure Backup? Microsoft's native, policy-based backup service for Azure VMs, databases, files and on-premises servers, with no backup servers to run."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-backup, azure-virtual-machines, sql-server, azure-backup-soft-delete, immutable-backup, multi-user-authorization]
video: Yp40n06AK_I
video_title: "How to Use Azure Backup: Protect VMs, SQL & On-Prem Data"
video_date: 2026-10-21
keypoints:
  - "Azure Backup is a native Azure service that backs up workloads in Azure and on-premises with central policies, without backup infrastructure for you to deploy or manage."
  - "Recovery Services vaults hold Azure VMs, SQL Server and SAP HANA in Azure VMs, Azure Files and on-premises backups. Backup vaults hold Azure Disks, Blobs and PostgreSQL."
  - "A vault must sit in the same Azure region as the VMs it protects, and its storage redundancy can't be changed once backups are stored."
  - "An Azure VM backup has two phases: a snapshot kept next to the disks for Instant Restore, then a transfer of only the changed blocks to the vault."
  - "Soft delete is on by default with 14 days of retention, adjustable up to 180 days, and can't be turned off in Azure public regions."
  - "Locking an immutable vault is irreversible. Multi-user authorization adds a Resource Guard so one admin alone can't disable soft delete or MUA."
  - "My rule of thumb: decide vault region and redundancy before the first backup, then prove every critical workload with a restore test."
faq:
  - q: "Does Azure Backup charge for restores or data egress?"
    a: "Not from the standard tier. Microsoft's Azure Backup FAQ states that recovery is free and that you aren't charged for egress traffic. The Azure Backup pricing page adds one exception: restoring from the archive tier incurs a one-time data retrieval fee. You pay for protected instances and the backup storage they consume, plus snapshot storage for Instant Restore. Use the Azure Backup pricing estimator on Microsoft Learn for your region."
  - q: "Can Azure Backup back up Linux servers on-premises?"
    a: "Not with the MARS agent. Microsoft states the MARS agent can be installed only on Windows machines. For Linux VMs running on Hyper-V or VMware, Microsoft Azure Backup Server (MABS) or System Center DPM are the documented options."
  - q: "How often can Azure Backup back up an Azure VM?"
    a: "With the Enhanced policy you can schedule VM backups every 4, 6, 8, 12 or 24 hours. Enhanced policy also keeps Instant Restore snapshots from 1 to 30 days, with 7 days as the default. Shorter intervals reduce the maximum snapshot retention."
  - q: "Is Azure Backup the same as Azure Site Recovery?"
    a: "No. Azure Backup focuses on data protection: backup and restore of recovery points. Microsoft points to Azure Site Recovery for disaster recovery and failover orchestration, where whole workloads are replicated to another region and started there."
  - q: "Where do I monitor Azure Backup across many vaults?"
    a: "Backup center is now a legacy experience and no longer appears in Azure portal search. Microsoft recommends the Resiliency experience, which extends what Azure Business Continuity Center offered, for managing backups across vaults, subscriptions and regions."
---

Azure Backup is Microsoft's native backup service for Azure. It protects Azure virtual machines, SQL Server and SAP HANA databases in VMs, Azure Files, Blobs, Disks and on-premises Windows servers through central policies, and stores recovery points in a vault. You don't deploy or patch any backup infrastructure yourself; you pick a vault, a policy and the workloads.

In short: Azure Backup is for backup and restore of data, not for failing over whole workloads. This guide shows which vault fits which workload, how a VM backup runs, which settings you can't undo later, and what drives the cost.

## What is Azure Backup and what does it protect?

Azure Backup protects Azure compute, databases, storage, containers and on-premises machines. Microsoft's overview lists Azure Virtual Machines and Azure Disks; SQL Server, SAP HANA, SAP ASE, PostgreSQL, MySQL Flexible Server and Azure Cosmos DB; Azure Files, Blobs and Data Lake Storage; Azure Kubernetes Service; and on-premises files, folders, system state, Hyper-V and VMware through agents.

The workload decides the vault. A **Recovery Services vault** and a **Backup vault** are both vaults, but they serve different data sources:

| Workload | Vault type | How it's backed up |
|---|---|---|
| Azure VMs | Recovery Services vault | Snapshot extension on the VM, changed blocks to the vault |
| SQL Server or SAP HANA in an Azure VM | Recovery Services vault | Workload-aware backup, SQL log backups as often as every 15 minutes |
| Azure Files | Recovery Services vault | Share snapshots in the storage account |
| On-premises Windows files, folders, system state | Recovery Services vault | MARS agent (Windows only) |
| On-premises Hyper-V, VMware, applications | Recovery Services vault | MABS or System Center DPM, then to Azure |
| Azure Disks, Azure Blobs, PostgreSQL | Backup vault | Vault-native policies |

My rule of thumb: if the [Azure Backup](https://www.m365.fm/entity/azure-backup/) workload runs inside a VM or on-premises, it goes to a Recovery Services vault. Newer PaaS data sources go to a Backup vault.

## How does Azure Backup work behind the scenes?

An Azure VM backup runs in two phases: a snapshot, then a transfer to the vault. A recovery point exists as soon as the snapshot finishes.

During the first backup of a running VM, Azure Backup installs a backup extension (VMSnapshot on Windows, VMSnapshotLinux on Linux). On Windows it coordinates with VSS for an app-consistent snapshot. On Linux you need pre- and post-scripts for app consistency.

The snapshots stay next to the disks for **Instant Restore**. The Standard policy keeps them for 2 days by default (configurable from 1 to 5 days). The Enhanced policy keeps them for 7 days by default (1 to 30 days). Snapshots add their own storage cost.

The transfer phase then copies only the blocks that changed since the last backup. Microsoft notes this can take several hours at peak times, and total backup time for a daily policy is normally under 24 hours. New disks or heavy churn can push it past that. Azure Backup uses incremental backups for all backups to Azure, so you don't need periodic full backups.

For databases, the model is different. SQL Server in an Azure VM supports log backups as often as every 15 minutes, which allows point-in-time restore to a specific second.

## Which region and redundancy should an Azure Backup vault use?

The vault must be in the same region as the VMs it protects. Microsoft states you need a vault in every region that contains VMs you want to back up, and moving vaults across regions isn't supported. The vault and the VM may be in different subscriptions.

Redundancy is the second early decision. Recovery Services vaults default to **GRS**, which copies backup data to a secondary region. **LRS** keeps three copies in one datacenter. **ZRS** spreads them across availability zones. You can change between GRS and LRS only before backups are stored in the vault. Archive tier isn't supported on ZRS vaults.

My recommendation: GRS for production, LRS for dev and test, decided before you enable the first backup item.

## How secure is Azure Backup against ransomware?

Azure Backup layers encryption, soft delete, immutability and multi-user authorization. Each one blocks a different attack step.

- **Encryption:** traffic to a Recovery Services vault is encrypted with AES-256 over HTTPS, and data at rest uses Azure Storage Service Encryption. MARS backups are also encrypted with your passphrase before upload.
- **Soft delete:** deleted backup data is kept 14 days by default, configurable from 14 to 180 days. In Azure public regions you can't disable it. The first 14 days of vaulted backups cost nothing extra.
- **Immutable vault:** blocks deleting recovery points before they expire and reducing retention. Once you lock it, the setting can't be disabled; Microsoft calls locking irreversible.
- **[Multi-user authorization](https://www.m365.fm/entity/multi-user-authorization/):** a Resource Guard, owned by a separate security admin, protects critical operations. Disabling soft delete and removing MUA are always protected; reducing retention is protected by default.

One correction to a claim you'll hear often: the Microsoft Defender for Cloud integration doesn't scan backup data for malware. It's in preview, covers Azure VM backups and marks recovery points as suspicious based on Defender for Servers alerts on the source VM. "No threats reported" doesn't mean the backup was verified clean.

## How much does Azure Backup cost?

You pay for each protected instance and the backup storage it consumes, plus snapshot storage for Instant Restore. Microsoft's FAQ states that recovery is free with no egress charges; only restores from the archive tier carry a one-time data retrieval fee. Current rates are on the Azure pricing page, and the Learn pricing article provides an estimator.

Three levers matter most. Data churn drives storage, because only changed blocks are sent. The redundancy you pick (LRS, ZRS or GRS) sets the storage price. And the archive tier can lower long-term retention cost, but only for monthly and yearly VM recovery points, or full SQL Server and SAP HANA recovery points, and with a 180-day early deletion period. Microsoft warns that for low-churn VMs, archiving can even raise total cost.

## How do you get started with Azure Backup?

Start small and prove the restore works. My recommendation for a first rollout:

1. Pick the one workload that would hurt most if lost.
2. Create the vault in that workload's region and set redundancy before the first backup.
3. Assign a policy with retention that matches a real requirement, not "keep everything for years".
4. Turn on immutability and MUA once the policy is stable, because locking can't be undone.
5. Restore the VM to a test location and check that the application starts.

Azure Backup isn't disaster recovery. For failover of whole workloads, Microsoft points to [Azure Site Recovery](https://www.m365.fm/entity/azure-site-recovery/). For a worked example of both, see [disaster recovery for Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/disaster-recovery-for-azure-virtual-desktop-options-and-trade-offs/) and [what to back up in an AVD environment](https://www.m365.fm/community/u/mirko-p/blog/what-to-back-up-in-an-avd-environment/).

## Sources

- https://learn.microsoft.com/azure/backup/backup-overview
- https://learn.microsoft.com/azure/backup/backup-architecture
- https://learn.microsoft.com/azure/backup/backup-support-matrix
- https://learn.microsoft.com/azure/backup/backup-azure-backup-faq
- https://learn.microsoft.com/azure/backup/backup-vault-overview
- https://learn.microsoft.com/azure/backup/backup-azure-vms-introduction
- https://learn.microsoft.com/azure/backup/backup-instant-restore-capability
- https://learn.microsoft.com/azure/backup/backup-azure-vms-enhanced-policy
- https://learn.microsoft.com/azure/backup/backup-azure-enhanced-soft-delete-about
- https://learn.microsoft.com/azure/backup/backup-azure-immutable-vault-concept
- https://learn.microsoft.com/azure/backup/multi-user-authorization-concept
- https://learn.microsoft.com/azure/backup/threat-detection-overview
- https://learn.microsoft.com/azure/backup/archive-tier-support
- https://learn.microsoft.com/azure/backup/azure-backup-pricing
- https://learn.microsoft.com/azure/backup/backup-center-overview
- https://learn.microsoft.com/azure/resiliency/resiliency-overview
- https://azure.microsoft.com/pricing/details/backup/
