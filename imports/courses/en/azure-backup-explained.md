# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Backup Explained: Vaults, Policies, Security, Costs (57 characters) |
| Meta description | How Azure Backup protects VMs, SQL Server and on-premises data, how vaults and policies work, how to lock backups against ransomware and what it costs. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/` |
| Main keyword | Azure Backup explained |
| Search intent | Informational with a practical follow-up: "How does Azure Backup work, which vault and policy do I need for my VMs and SQL servers, how do I protect the backups themselves and what will it cost?" Audience: Azure administrators who must set up or take over backup for VMs, databases and on-premises servers |
| Secondary keywords | Recovery Services vault, Backup vault, Azure VM backup policy, Enhanced policy, Instant Restore, SQL Server backup in Azure VM, MARS agent, soft delete Azure Backup, immutable vault, multi-user authorization, Azure Backup pricing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,389 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Backup explained Recovery Services vault backup policy" and related terms. Page one is almost entirely Microsoft: Learn "Azure Backup architecture", "Backup cloud and on-premises workloads to cloud" (best practices), "Back up Azure VMs in a Recovery Services vault", the Azure Policy reference for backup, the Learn training module "How Azure Backup works" and an older Azure blog post on VM backup policy management.

| Page | Strengths | Gaps |
|---|---|---|
| Learn: Azure Backup architecture | complete component reference | long, no decision path, no costs |
| Learn: best practices guidance | vault design, governance, security | written for architects, little on day-to-day restore testing |
| Learn: Back up Azure VMs in a vault | exact portal steps | VMs only, Standard vs Enhanced policy choice not explained |
| Learn training module | gentle introduction | no 2026 changes (secure by default, time-based immutability, Resiliency) |
| Azure blog on policy management | policy concepts | outdated portal paths |

**Gaps this article fills:** One page that explains how Azure Backup works, which vault and policy to pick for VMs, SQL Server and on-premises servers, how to harden the vault with soft delete, immutability and multi-user authorization, what it costs at list price as of December 2026, and how to prove restores work. Disaster recovery with Site Recovery is the previous unit and only linked here.

---

# Azure Backup Explained: Vaults, Policies, Security and Costs

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure Backup is Microsoft's managed backup service for Azure and on-premises workloads. It is "a centralized, policy-based solution to back up workloads across Azure and on-premises environments without the need to deploy or manage backup infrastructure" [1]. You create a vault, assign a backup policy with schedule and retention, and Azure Backup takes snapshots or workload-aware backups and stores recovery points in the vault [1]. You pay a monthly fee per protected instance plus the backup storage you use [16][17].

> **Key takeaways**
> - Two vault types: Recovery Services vaults for VMs, SQL Server and SAP HANA in VMs, Azure Files and on-premises agents; Backup vaults for newer workloads such as blobs, disks, PostgreSQL and AKS [2][3][4].
> - Azure VM backup runs in two stages: a snapshot that is ready for Instant Restore, then a transfer to the vault [7].
> - The Enhanced policy backs up VMs as often as every 4 hours and keeps snapshots up to 30 days; the Standard policy backs up once a day [6][7].
> - Soft delete is now enforced by default in Azure public regions: 14 days free, extendable to 180 days [9].
> - Lock immutability and add multi-user authorization with Resource Guard so that one stolen admin account cannot delete your backups [10][11].
> - Choose the vault's storage redundancy before the first backup. After backups start, "the replication type can't be modified" [2].

> **About this unit:** This is unit 18 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/), which keep workloads running. This unit is about getting data back after it was deleted, corrupted or encrypted. The next unit covers [Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/).

## What Azure Backup is, and what it is not

Microsoft lists four reasons to use Azure Backup [1]:

- "Protect data against accidental deletion, corruption, or ransomware"
- "Retain data for short-term and long-term compliance needs"
- "Manage backups centrally across workloads and environments"
- "Restore individual items or entire workloads based on your business requirements"

And one clear boundary: "Azure Backup focuses on data protection (backup and restore). For disaster recovery and failover orchestration, use Azure Site Recovery" [1]. The previous unit covers replication and failover; this unit covers getting a clean copy of the data back.

The unit video, "Azure Backup Explained: Protect VMs, SQL and On-Prem Data", opens with the classic problem: with tapes and backup servers you only found out whether a backup worked when you tried to restore it. Azure Backup removes the hardware, but not that risk. The last section of this article is about testing restores.

## What Azure Backup protects

Microsoft groups the supported workloads as follows, as of December 2026 [1]:

| Category | Workloads |
|---|---|
| Azure compute | Azure Virtual Machines, Azure Disks |
| Databases | SQL Server, SAP HANA, SAP ASE (Sybase), PostgreSQL Server, PostgreSQL Flexible Server, MySQL Flexible Server, Azure Cosmos DB |
| Storage | Azure Files, Azure Blobs, Azure Data Lake Storage |
| Containers | Azure Kubernetes Service (AKS) |
| On-premises | Files, folders, system state, Hyper-V, VMware (via agents) |

The video names the same core list: Azure VMs, SQL Server and SAP HANA, on-premises servers, file shares, blobs and disks. Microsoft has added several workloads during 2026, for example vaulted backup for Azure Cosmos DB and snapshot backup for SQL Server instances, both generally available in November 2026 [15].

### Recovery Services vault or Backup vault?

Both are "storage entities in Azure" that hold backup data and act as a security and access boundary [3][4]. Which one you use depends on the workload, not on taste:

| | Recovery Services vault | Backup vault |
|---|---|---|
| Typical workloads | Azure VMs, SQL Server and SAP HANA in Azure VMs, Azure Files, on-premises via MARS, MABS and DPM [2][3] | Azure Blobs, Azure Database for PostgreSQL, disks and other newer workloads [4] |
| Cross Region Restore | For Azure VMs in the paired region, enabled at vault level [3] | Available for some workloads, for example PostgreSQL [4] |
| Encryption | Platform-managed keys by default; customer-managed keys from Azure Key Vault optional; "AES 256" [3] | Check the encryption options per workload |
| Soft delete, immutability, MUA | Yes [9][10][11] | Yes [9][10][11] |

Limits to plan around [2]:

- "Up to 500 Recovery Services vaults or Backup vaults in a single subscription."
- "Up to 2000 datasources across all workloads" per vault, and "up to 1,000 Azure VMs in a single vault".
- "You need a vault in every Azure region that contains VMs you want to back up. You can't back up to a different region." The vault and the VM can be in different subscriptions; cross-subscription VM backup became generally available in November 2026, as long as VM and vault share the tenant and region [2][15].

### Storage redundancy: decide before the first backup

When you create a vault, the storage replication type defaults to geo-redundant storage (GRS) [14]. You can choose locally redundant (LRS), zone-redundant (ZRS) or geo-redundant storage [3]. Microsoft's best practice guide suggests LRS for "non-critical workloads like non-prod and dev" [14].

The trap: "You can modify the storage replication type ... for a vault before backups are stored. After backups begin in the vault, the replication type can't be modified" [2]. Set it in **Vault > Settings > Properties > Backup Configuration > Update** right after you create the vault [5].

## How Azure VM backup works

### The two stages: snapshot, then vault

The video describes a two-stage process, and Microsoft's Instant Restore documentation confirms it [7]:

1. **Take a VM snapshot.** A recovery point is created "as soon as the snapshot is finished", with the type *snapshot*. You can restore from it immediately.
2. **Transfer the snapshot to the vault.** After the transfer, the recovery point type changes to *snapshot and vault*.

Snapshots stay next to the disks for fast restores. By default that is "2 days with the Standard policy and 7 days with the Enhanced policy", configurable "from 1 to 5 days for the Standard policy and from 1 to 30 days for the Enhanced policy" [7]. Snapshots cost extra storage. Microsoft's example: a 100 GB VM with 2% daily change and 5 days of Instant Restore retention is billed for 108 GB of snapshot storage [7].

After the first copy, backups are incremental: "Backup is incremental (only changed data)" [5]. The video's example of a 100 GB VM with 2 GB daily change and a nightly backup of about 2 GB is a fair simplification.

### Consistency levels

Azure Backup uses a backup extension on the VM to coordinate snapshots. For Windows, "Azure Backup coordinates with VSS to take an application-consistent snapshot"; for Linux you write pre-scripts and post-scripts [5]. The levels [5]:

| Level | What it captures | When you get it |
|---|---|---|
| Application-consistent | Memory content and pending I/O, through VSS or scripts | Default when the extension can coordinate |
| File-system consistent | All files at the same moment | Default for Linux without scripts |
| Crash-consistent | Only what is on disk | Opt-in, or when the VM is off or app-consistent backup fails |

For SQL Server VMs, VM backup triggers a VSS copy-only backup by default, so it does not truncate SQL logs or break another tool's backup chain [5]. There is also an agentless multi-disk crash-consistent option that does not need the VM agent [5].

### Standard or Enhanced policy?

| Setting | Standard policy | Enhanced policy |
|---|---|---|
| Frequency | Once a day [2] | Every 4, 6, 8, 12 or 24 hours, or daily and weekly [6] |
| Instant Restore snapshot retention | 1 to 5 days, default 2 [7] | 1 to 30 days, default 7 [6][7] |
| Disk support | Standard HDD, Standard SSD, Premium SSD [7] | Adds Premium SSD v2 and Ultra Disks [7] |
| Trusted Launch VMs | Only through CLI, PowerShell and REST API [6] | Supported [6] |
| Snapshot zone resiliency | No | Zone-redundant storage for Instant Restore snapshots [6] |
| First backup | Starts incremental | Full recovery point first [7] |

Enhanced policy defaults for retention are 180 days for daily, 12 weeks for weekly, 60 months for monthly and 10 years for yearly points [6]. The trade-off is cost: "Protection of a VM with an enhanced policy incurs more snapshot costs" [6]. For most production VMs the Enhanced policy is the better default in 2026, because newer VM types need it and the full first recovery point is safer [6][7].

## SQL Server, SAP HANA and on-premises servers

### SQL Server in Azure VMs

A VM backup restores the whole VM. If you need to restore one database to a point in time, use the workload-aware SQL backup. Microsoft lists its features [8]:

- "Workload aware backups that support all backup types - full, differential, and log"
- "15 minute RPO (recovery point objective) with frequent log backups"
- "Point-in-time recovery up to a second"

Azure Backup installs the `AzureBackupWindowsWorkload` extension on the VM when you discover databases [8]. In November 2026 Microsoft also made snapshot-based backup for SQL Server instances generally available: disk snapshots every 6 hours or more plus log backups every 15 minutes or more, with restores to an alternate VM and point-in-time recovery [8][15]. Choose snapshot-based backup for large databases where streaming full backups take too long.

The video's "15 minutes" for critical databases is correct. Its price of about 30 USD per month for a database is close but not exact; see the cost section.

### On-premises servers: MARS, MABS and DPM

The video mentions the two on-premises paths. The details [2]:

| Path | What it backs up | Frequency to Azure | Notes |
|---|---|---|---|
| MARS agent directly | Files, folders, system state on Windows | Up to three times a day | "The MARS agent can be installed only on Windows machines"; data is encrypted with a passphrase before upload [2] |
| Microsoft Azure Backup Server (MABS) | Files, folders, volumes, system state, app data; Hyper-V and VMware VMs | Twice a day | Backs up to local MABS storage first, then to the vault |
| System Center DPM | Same as MABS | Twice a day | For organizations that already run System Center |

Linux on-premises machines need MABS or DPM; "Direct backup of on-premises machine that's running Linux" is not supported [2]. Keep the MARS passphrase in a safe place outside the server. Without it, you cannot decrypt your backups.

## Secure the backups themselves

Attackers know that backups stop ransomware, so they go after the backups first. The video makes this point well. Azure Backup has four layers against it, and since 2026 the first one is on by default.

### 1. Soft delete (on by default)

"Azure Backup enforces soft delete by default for Recovery Services vaults and Backup vaults in all Azure public regions" [9]. Facts [9]:

- Deleted backup data stays recoverable for 14 days by default. "The duration can range from 14 to 180 days."
- "You don't incur additional costs for 14 days. However, you're charged for any period beyond 14 days."
- In public regions, "you can't disable soft delete from the Azure portal."
- Deleted vaults also go into a soft-deleted state and can be recovered within the retention period.

The video's "14 days" is right. What changed since many older guides: soft delete is no longer something you switch on. For Backup vaults, the secure-by-default behavior became generally available in November 2026 [15].

### 2. Immutable vault

Immutability blocks "any operations that could lead to loss of recovery points" [10]. It has three states [10]:

| State | Effect |
|---|---|
| Disabled | No operations blocked |
| Enabled | Destructive operations blocked; can still be turned off |
| Enabled and locked | WORM storage, cannot be turned off. "Immutability locking is irreversible." |

Since September 2026 you can set **time-based immutability**, "for a specific duration that's independent of the backup policy retention period", in both vault types [15]. That helps when you want, for example, 30 days of locked recovery points but longer, cheaper retention for the rest. Microsoft recommends locking "after you're satisfied with the impact of immutability" [10]. Test with "Enabled" first, then lock.

The video says that once a retention period is set, no administrator can delete the recovery point early. That is only true when immutability is enabled, and only fully irreversible when it is locked.

### 3. Multi-user authorization (MUA) with Resource Guard

MUA adds a second authorization check for critical operations through a separate Azure resource, Resource Guard [11]. The rules [11]:

- "A different user must own the Resource Guard instance."
- "The vault admin must not have Contributor, Backup MUA Admin, or Backup MUA Operator permissions on Resource Guard."
- You can place Resource Guard "in a subscription or tenant that's different from the one that contains the vaults."

Mandatory protected operations include disabling soft delete and removing MUA protection. Optional ones, on by default, include deleting protection, reducing retention in a policy, stopping backup and disabling immutability [11]. In practice, the backup admin requests the change, and a security admin who owns the Resource Guard grants time-limited access, for example through Privileged Identity Management.

### 4. Least privilege with built-in roles

Azure Backup has three built-in roles [13]:

| Role | Can do | Cannot do |
|---|---|---|
| Backup Contributor | Create vaults and policies, configure and stop backups | Delete the vault, grant access |
| Backup Operator | Enable backup, run on-demand backups, restore | Remove backups, manage policies |
| Backup Reader | View all backup operations | Change anything |

Restoring a VM needs **Backup Operator** on the vault; creating or changing a policy needs **Backup Contributor** [13]. Give monitoring staff Backup Reader only. Role design for Azure in general is covered in [unit 2 on Azure RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/).

### A note on Defender for Cloud

The video says Defender for Cloud scans recovery points for malware before you restore. That is not quite how it works. The feature is in preview and works with Defender for Servers Plan 1 and Plan 2. Microsoft says "Source-scan integration is alert-driven; it doesn't independently scan the recovery-point blobs stored in the vault for malware." Azure Backup flags recovery points based on Defender alerts on the source VM, which helps you pick a clean point [15][18].

## Restore options

For Azure VMs, the main restore options are [12]:

| Option | Use it when |
|---|---|
| Create a new VM | You need a working VM quickly; it must be in the same region as the source |
| Restore disk | You want to customize the VM; Azure Backup generates a template |
| Replace existing | The VM exists and only its disks are bad; Azure Backup snapshots the current state first |
| Cross Region Restore | The primary region is unavailable and the vault uses GRS with Cross Region Restore enabled |
| Cross Subscription Restore | The restored VM belongs in another subscription in the same tenant |
| Cross Zonal Restore | You want the restored VM in a different availability zone |
| File recovery | You need a few files; Azure Backup gives you a script that mounts the recovery point [19] |

Cross Tenant Restore is in preview as of December 2026 [12][15].

## Worked example: backup for 20 VMs, 3 SQL servers and a branch file server

**Situation.** A company runs 20 production VMs and 3 SQL Server VMs in Germany West Central, plus one Windows file server in a branch office. Requirements: daily VM backups kept 30 days, monthly points kept 12 months, SQL point-in-time restore within the last 14 days, and protection against an attacker who takes over a subscription owner account.

**Design.**

1. **Vault.** One Recovery Services vault in Germany West Central, in a dedicated backup subscription. Storage redundancy set to GRS before the first backup, Cross Region Restore enabled [2][3].
2. **VM policy.** Enhanced policy, daily at 01:00, Instant Restore retention 7 days, daily points 30 days, monthly points 12 months [6].
3. **SQL policy.** Workload-aware SQL backup: weekly full, daily differential, log backups every 15 minutes, log retention 14 days [8].
4. **Branch server.** MARS agent on the file server, backing up the data volumes twice a day; passphrase stored in the company password vault [2].
5. **Security.** Soft delete retention raised to 30 days, immutability enabled for 30 days and locked after a two-week test, Resource Guard in a separate security subscription owned by the security team [9][10][11].
6. **Roles.** The operations team gets Backup Operator, the cloud platform team Backup Contributor, the service desk Backup Reader [13].

**Cost sketch, East US list prices as of December 2026 [16].** Germany West Central prices differ; use the pricing calculator for your region. Assume the VMs are between 50 and 500 GB each, which is one 10 USD unit per VM [16][17].

| Item | Calculation | Per month |
|---|---|---|
| 20 Azure VM protected instances | 20 × 10 USD | 200 USD |
| 3 SQL Server in Azure VM protected instances | 3 × 25 USD | 75 USD |
| 1 on-premises server | 1 × 10 USD | 10 USD |
| Vault storage, 6 TB on GRS | 6,000 GB × 0.0448 USD | about 269 USD |
| Instant Restore snapshots | billed as managed disk snapshots | varies with change rate [7] |

Total before snapshots: about 554 USD per month. Switching non-critical VMs to an LRS vault (0.0224 USD per GB) would halve their storage cost [16]. The video's estimate of 15 to 20 USD per month for a 200 GB VM is plausible at these prices, but depends heavily on retention and change rate.

## Cost model in detail (as of December 2026)

Azure Backup charges two things: a monthly protected instance fee and the backup storage consumed [17]. Outbound data during restores is not charged; Microsoft says Azure Backup "doesn't limit the amount of inbound or outbound data you transfer, or charge for the data that's transferred" [1].

The pricing page bills Azure VMs and on-premises servers by size tier: up to 50 GB, more than 50 GB up to 500 GB, and "for each 500 GB increment" above that [17]. The page shows prices only in the browser, so the figures below come from the Azure Retail Prices API for East US [16]:

| Meter | List price |
|---|---|
| Azure VM protected instance | 10 USD per month (per 500 GB unit) |
| SQL Server in Azure VM protected instance | 25 USD per month |
| SAP HANA on Azure VM protected instance | 80 USD per month |
| On-premises server protected instance | 10 USD per month |
| Azure Files (snapshot) protected instance | 5 USD per month |
| Standard storage LRS / ZRS / GRS | 0.0224 / 0.028 / 0.0448 USD per GB per month |
| Archive storage LRS / GRS | 0.0013 / 0.004 USD per GB per month |
| Threat detection | 0.25 USD per protected instance per month |

The video's figures (about 5 USD for a VM under 50 GB, 10 USD up to 500 GB) match the tier structure. Its "about 30 USD" for a SQL database is higher than the current East US list price of 25 USD. Its comparison with third-party tools is the presenter's estimate and was not checked here.

Three ways to cut cost without losing safety:

- **Use the archive tier** for long-term monthly and yearly points. It costs a fraction of standard storage [1][16].
- **Match redundancy to the workload.** LRS for dev and test vaults, GRS for production [14].
- **Use granular billing**, generally available since October 2026, to show each team what its backups cost [15].

## Monitoring and governance

Backups that fail silently are a common problem. Microsoft's tools [14][18]:

- **Built-in job monitoring** per vault for backup, restore and delete jobs.
- **Resiliency in Azure**, which "extends the capabilities previously available in Azure Business Continuity Center" and gives one view of jobs, alerts, reports and protection status across vaults [18]. It replaces Backup center, which is now legacy.
- **Backup reports** through Log Analytics and workbooks. Use the built-in Azure Policy that configures diagnostic settings on new vaults [14].
- **Azure Policy** to make sure VMs with certain tags get backed up automatically. See [unit 3 on Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).
- **Alerts** for critical events such as deleted backup data, routed through action rules to mail, ITSM or webhooks [14].

## The biggest mistake: untested restores

The video ends on the most important point: a backup you have never restored is a hope, not a plan. A simple monthly routine:

1. Pick one VM, one SQL database and one on-premises folder at random.
2. Restore the VM as a new VM into an isolated test network; restore the database to a point in time on another VM; restore the folder to an alternate location.
3. Time each restore and compare it with your recovery time objective.
4. Check that the application starts, the data is current and the restored VM has the extensions and agents it needs.
5. Record the result and fix what failed before the next test.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Leaving the vault on default GRS for dev and test | Double storage cost for data nobody needs in another region | Separate LRS vault for non-critical workloads, chosen before the first backup [2][14] |
| Using the Standard policy for new VMs | Premium SSD v2, Ultra Disk and Trusted Launch VMs are not fully supported | Enhanced policy as default [6] |
| Relying on VM backup for SQL point-in-time restores | Only whole-VM restore points once a day | Workload-aware SQL backup with 15-minute logs [8] |
| Locking immutability on day one | Retention mistakes cannot be undone | Enable, test, then lock [10] |
| Vault admin also owns Resource Guard | MUA gives no extra protection | Different owner, ideally a different subscription or tenant [11] |
| Losing the MARS passphrase | On-premises backups cannot be decrypted | Store it outside the server, in a password vault [2] |
| Never restoring | Problems surface during the incident | Monthly restore tests |

## FAQ

### What is the difference between a Recovery Services vault and a Backup vault?

Recovery Services vaults hold backups of Azure VMs, SQL Server and SAP HANA in VMs, Azure Files and on-premises servers [2][3]. Backup vaults hold newer workloads such as blobs, disks and PostgreSQL [4]. Both support soft delete, immutability and multi-user authorization [9][10][11].

### How often can Azure Backup back up a VM?

With the Standard policy, once a day. With the Enhanced policy, as often as every 4 hours [2][6]. For SQL Server inside a VM, log backups can run every 15 minutes [8].

### How long does Azure Backup keep deleted backups?

Soft delete keeps deleted backup data for 14 days at no extra cost. You can extend the period to 180 days and pay for the extra days [9]. In Azure public regions soft delete is enforced and cannot be disabled in the portal [9].

### Can I change a vault from GRS to LRS later?

Only before the first backup. "After backups begin in the vault, the replication type can't be modified" [2]. To change it later you need a new vault and new backups.

### How much does Azure Backup cost for one VM?

For a VM between 50 and 500 GB, the East US list price is 10 USD per month for the protected instance plus storage, for example 0.0224 USD per GB on LRS, as of December 2026 [16][17]. Snapshots for Instant Restore are billed as extra storage [7].

### Does Azure Backup protect against ransomware?

It helps when you configure it fully: soft delete is on by default, a locked immutable vault blocks deletion of recovery points, and multi-user authorization stops a single compromised admin from disabling protection [9][10][11]. Defender for Cloud integration (preview) flags recovery points based on alerts from the source VM [18].

### Is Azure Backup the same as Azure Site Recovery?

No. Azure Backup restores data from recovery points. Site Recovery replicates VMs and fails them over to another zone or region. Microsoft states that for "disaster recovery and failover orchestration", you use Site Recovery [1].

## Conclusion

Azure Backup is simple to switch on and easy to get slightly wrong. The vault type follows the workload, the storage redundancy must be set before the first backup, and the policy decides how much data you can lose and how fast you can restore. The security layers matter as much as the schedule: soft delete is now on by default, but immutability and multi-user authorization are your job.

Your next steps:

1. List every workload and assign it to a Recovery Services vault or Backup vault, per region.
2. Set storage redundancy on new vaults before you protect anything.
3. Move VMs to the Enhanced policy and SQL Server VMs to workload-aware backup.
4. Enable immutability, test it, then lock it; add Resource Guard with a separate owner.
5. Run a restore test every month and record the result.

Next, continue with [unit 19 on Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) to alert on failed backups. If you store file shares, see [unit 15 on Azure Files vs Azure NetApp Files](https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/). Glossary entries on m365.fm: [Azure Backup](https://www.m365.fm/entity/azure-backup/), [soft delete for Azure Backup](https://www.m365.fm/entity/azure-backup-soft-delete/), [immutable backup](https://www.m365.fm/entity/immutable-backup/), [multi-user authorization](https://www.m365.fm/entity/multi-user-authorization/) and [ransomware](https://www.m365.fm/entity/ransomware/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the `ms.date` in the Microsoft Docs source; pages were read from the public MicrosoftDocs/azure-docs repository on GitHub that feeds Microsoft Learn.

1. What is the Azure Backup service? (ms.date September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-overview (S)
2. Support matrix for Azure Backup (ms.date March 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-support-matrix (S)
3. Recovery Services vaults overview (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-recovery-services-vault-overview (S)
4. Backup vaults overview (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-vault-overview (S)
5. About Azure VM backup (ms.date January 8, 2026) and Back up Azure VMs in a Recovery Services vault (ms.date March 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-introduction and https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-vms-prepare (S)
6. Back up an Azure VM by using an Enhanced policy (ms.date February 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-enhanced-policy (S)
7. Azure Instant Restore capability (ms.date November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-instant-restore-capability (S)
8. About SQL Server backup in Azure VMs (ms.date April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-sql-database (S)
9. Secure by default with soft delete for Azure Backup (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/secure-by-default (S)
10. Immutable vault for Azure Backup (ms.date November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept (S)
11. Multiuser authorization using Resource Guard (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/multi-user-authorization-concept (S)
12. Restore Azure VMs by using the Azure portal (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-arm-restore-vms (S)
13. Use Azure role-based access control to manage Azure Backup recovery points (ms.date October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-rbac-rs-vault (S)
14. Back up cloud and on-premises workloads to cloud: best practices (ms.date June 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/guidance-best-practices (S)
15. What's new in Azure Backup (updates through November 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/whats-new (S)
16. Azure Retail Prices API, service "Backup", region East US (consumption meters listed above). Microsoft. https://prices.azure.com/api/retail/prices (S)
17. Azure Backup pricing (tier structure; amounts render only in the browser). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/backup/ (S)
18. Threat detection in Azure Backup with Microsoft Defender for Cloud integration (preview) (ms.date November 12, 2026) What is Resiliency? (ms.date November 9, 2026) and Backup center overview and transition to Resiliency (legacy experience). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/threat-detection-overview, https://learn.microsoft.com/en-us/azure/resiliency/resiliency-overview and https://learn.microsoft.com/en-us/azure/backup/backup-center-overview (S)
19. Recover files from Azure virtual machine backup (ms.date October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-restore-files-from-vm (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn "Azure Backup architecture", Learn training module "How Azure Backup works", Azure blog "Azure VM backup policy management", Learn "Azure Policy built-in definitions for Azure Backup".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 18 "Azure Backup". Video: Yp40n06AK_I "Azure Backup Explained: Protect VMs, SQL and On-Prem Data" (16:28; English summary and chapters from video_seo, German transcript read in parts).
- Video checks: two-stage snapshot and vault transfer, incremental backups, 14-day soft delete, AES-256 encryption, MUA, SQL 15-minute RPO, MARS and MABS for on-premises: confirmed [2][3][7][8][9][11]. Corrected in text: immutability only blocks early deletion when enabled and is only irreversible when locked [10]; Defender integration does not scan recovery points, it flags them based on source VM alerts and is preview [18]; SQL instance price about 30 USD vs 25 USD list in East US [16]. Not checked: TLS 1.2 in transit and private endpoint claims (not used in the article), Veeam price comparison (named as the presenter's estimate).
- Boundaries: Site Recovery and zones are unit 17 and only linked; monitoring is unit 19 and only touched; RBAC and Policy linked to units 2 and 3; Azure Files backup details belong with unit 15.
- Pricing: list prices from the Azure Retail Prices API (East US, USD); the pricing page shows placeholders without JavaScript. The "per 500 GB unit" reading of the VM meter follows the tier structure on the pricing page [17].
- Our recommendation, not from a source: Enhanced policy as default, the worked example and its cost sketch, the monthly restore routine, the common mistakes table.
- Volatile: preview status of threat detection and cross-tenant restore, Resiliency naming, prices, new workloads. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of Yp40n06AK_I and 19 sources opened today (Microsoft Docs source files from the public MicrosoftDocs/azure-docs GitHub repository, Azure Retail Prices API, Azure pricing page). No pre-written source article existed for this course.
- Internal links: course page (3x), units 17 (previous), 19 (next), 2, 3, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities azure-backup, azure-backup-soft-delete, immutable-backup, multi-user-authorization, ransomware, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,396.

### Round A: fact check 2026-12-08

- Re-verified today against Microsoft Docs source files: workload list and November 2026 GA items (cross-subscription VM backup, SQL instance snapshot backup, Cosmos DB vaulted backup, Backup vault secure by default), October 2026 granular billing GA and cross-tenant restore preview, September 2026 time-based immutability [15]; soft delete enforced, 14 to 180 days [9]; snapshot retention 1 to 5 and 1 to 30 days, 108 GB example [7]; Enhanced policy every 4 hours, default retentions, Standard policy Trusted Launch only via CLI, PowerShell, REST [6]; vault limits, MARS/MABS frequencies, replication type lock [2]; threat detection preview and alert-driven [18].
- Prices re-checked with the Azure Retail Prices API (East US): Azure VM 10, SQL in VM 25, SAP HANA 80, on-premises 10, Azure Files 5 USD per instance; LRS/ZRS/GRS 0.0224/0.028/0.0448, archive 0.0013/0.004 USD per GB; threat detection 0.25 USD. All match; cost sketch total (about 554 USD) correct.
- Corrected: Backup center "legacy" statement now backed by Microsoft's Backup center transition page, added to source [18]. Resiliency naming consistent with units 17 and 20.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 57, description 151 characters; FAQ 7; course page 2x; prev (unit 17) and next (unit 19) links correct.
- Removed the replica-vs-backup sentences that repeated unit 17 ("last Tuesday"); the section now points to the previous unit.
- Expert: no factual corrections needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,389.
