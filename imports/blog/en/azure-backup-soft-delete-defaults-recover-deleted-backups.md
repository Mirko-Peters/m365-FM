---
title: "Azure Backup Soft Delete: Defaults and How to Recover Backups"
summary: "Azure Backup soft delete keeps deleted backups for 14 days by default and can't be disabled in public regions. See the gaps and how to recover backups."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [azure-backup, azure-backup-soft-delete, immutable-backup, multi-user-authorization, ransomware, azure-rbac]
video: wyKbLhE_SMs
video_title: "Why Your Azure Backups Aren't Safe: The Truth About Defaults"
video_date: 2026-12-30
keypoints:
  - "Azure Backup enforces soft delete for Recovery Services vaults and Backup vaults in all Azure public regions. No portal, CLI, PowerShell or API call can disable it."
  - "Deleted backups stay recoverable for 14 days by default. You can extend the soft-delete retention to 180 days."
  - "The retention active at the moment of deletion applies, so extending it afterwards doesn't help items that are already deleted."
  - "Soft delete doesn't cover operational backups of blobs and Azure Files shares, or log recovery points of SQL Server and SAP HANA."
  - "Undelete puts a backup item in the Stop protection with retain data state. Scheduled backups start again only after you select Resume backup."
  - "The Backup Contributor role can stop backups and delete backup data. The Backup Operator role can't do either and can't manage policies."
faq:
  - q: "Can I permanently delete a soft-deleted Azure backup before the retention ends?"
    a: "No, not in Azure public regions. The old route was to disable soft delete, undelete the item and delete it again. Microsoft now states that soft delete can't be disabled through any client or API version. Plan for the item to stay until its soft-delete retention ends."
  - q: "Why can't I protect a VM again after deleting its backup?"
    a: "Azure Backup doesn't let you configure a backup item in the same vault while that item is soft deleted there. Undelete the item and resume backup in the same vault, or protect the VM in a different vault."
  - q: "Can I restore a deleted Recovery Services vault?"
    a: "Yes, within the soft-delete retention. Open Recovery Services vaults, select Manage Deleted Vaults, choose the vault and select Undelete Vault. Then undelete the backup items separately. Managed identities and private endpoints aren't restored, so you have to set them up again."
  - q: "Does Azure Backup soft delete protect Azure SQL Database backups?"
    a: "No, don't count on it. Long-term retention backups of Azure SQL Database are a feature of the SQL service, stored in Azure Blob storage and managed there. You can configure them as immutable. SQL Server running inside an Azure VM is different: Azure Backup protects it in a Recovery Services vault."
---

Azure Backup soft delete keeps deleted backup data recoverable for 14 days by default, and in Azure public regions nobody can turn it off. To recover a deleted backup, undelete the item in the vault, restore it if needed, and select **Resume backup**. Soft delete doesn't stop someone from deleting data, ending future backups, or waiting until the retention has passed.

## What does Azure Backup soft delete protect by default?

Soft delete is a delay between deleting backup data and losing it permanently. Azure Backup enforces it for Recovery Services vaults and Backup vaults in all Azure public regions, and you don't have to configure anything.

| Event | Default protection | What remains your job |
|---|---|---|
| Backup item deleted | Recoverable for 14 days | Notice it in time |
| Vault with soft-deleted items deleted in the portal | Vault is soft deleted and recoverable | Rebuild identities and private endpoints |
| Policy retention reduced | Affected recovery points are soft deleted | Raise the retention again |
| SQL Server or SAP HANA log recovery points removed | None | Restrict who can change policies |
| Operational backups of blobs or Azure Files shares deleted | None | Protect the storage account separately |
| Backups stopped, data retained | Old data stays, no new backups | Check for stopped protection yourself |

## Can you disable Azure Backup soft delete?

No, not in Azure public regions. Microsoft says no client or API version can disable it. That also closes the old way to purge backups early, which was to disable soft delete first. The video treats soft delete as a checkbox you enable and says an Owner can purge soft-deleted points. In public regions, that is outdated.

This applies to Backup vaults too: Microsoft announced general availability in November 2026. Any regional limits still listed on the configuration page are older.

## How long does Azure Backup keep deleted backups?

Azure Backup keeps deleted backups for 14 days by default. You can set the soft-delete retention to any period from 14 to 180 days. For Recovery Services vaults, the PowerShell cmdlet `Set-AzRecoveryServicesVaultProperty` does this with the parameter `SoftDeleteRetentionPeriodInDays`.

The setting that is active **at the time of deletion** decides how long an item survives. Extending it after an incident doesn't help items that are already deleted. Someone who lowers it to 14 days before deleting shortens your window.

For vaulted backups, the default 14 days are free. Longer retention is billed at regular backup rates, but the last 14 days stay free. With 60 days configured, you pay for the first 46. VM backup snapshots and operational disk backups are an exception and keep their normal cost.

**My recommendation:** ask how long a deletion could go unnoticed in your organization, including holidays. If the answer is more than a week, 14 days is too short. I would start production vaults at 30 days or more.

## How do you recover a soft-deleted Azure backup?

Undelete the backup item in the vault, then resume backup. You can't restore a soft-deleted VM until you undelete it, and undeleting alone doesn't restart the schedule.

1. Open the vault and go to the soft-deleted backup item. In **Resiliency**, you can filter for **Protection status == Soft deleted**.
2. Select **Undelete** and confirm. All recovery points reappear, and the item changes to *Stop protection with retain data*.
3. Restore from a recovery point if you need the data now.
4. Select **Resume backup** and choose a policy. If the portal shows **Grant Permissions**, select it, or backups can fail. Resuming also cleans up expired recovery points, so restore anything old you need first.

Recovery points lost to a shortened policy come back differently: increase the retention in the backup policy again.

After an attack, first remove the compromised identity's access.

## How do attackers delete Azure backups despite soft delete?

They use valid permissions and time. Soft delete doesn't check who is deleting or why.

- **Delete and wait.** The attacker stops protection and deletes the data. If nobody reacts before the retention ends, the data is permanently gone.
- **Shorten the policy.** Lower retention removes old recovery points. They are soft deleted too, except log recovery points.
- **Stop new backups.** Nothing is deleted, so soft delete has nothing to catch.
- **Use automation.** A pipeline identity with Contributor rights on every vault can do all of this at once.

## Which roles can delete Azure backups?

Backup Contributor can delete backup data, and Backup Operator can't.

| Role | Run and restore backups | Change policies | Stop backup and delete data |
|---|---|---|---|
| Backup Reader | No, view only | No | No |
| Backup Operator | Yes | No | No |
| Backup Contributor | Yes | Yes | Yes |

The general Owner and Contributor roles also include these rights, and they are inherited from the management group, subscription and resource group.

My rule of thumb: the identity that deploys a workload must not be able to delete its backups. Give daily operations Backup Operator and assign Backup Contributor only when needed, for example through [just-in-time access with Entra PIM](https://www.m365.fm/community/u/mirko-p/blog/just-in-time-access-entra-pim-setup/).

The video also suggests a deny assignment at management group level. You can't create one directly, because Azure creates and manages them. Remove the broad role assignments instead.

## Is Azure Backup soft delete enough against ransomware?

No. Soft delete buys time, but it doesn't prevent the deletion. Two more controls do, and neither is on by default.

| Control | What it does | On by default? |
|---|---|---|
| Soft delete | Delays permanent loss | Yes, enforced in public regions |
| Immutable vault | Blocks deleting recovery points before they expire | No |
| Multi-user authorization | Requires permission on a separate Resource Guard | No |

Locking an immutable vault is irreversible, so test your retention first. The steps for both are in [Azure Backup immutable vault and multi-user authorization setup](https://www.m365.fm/community/u/mirko-p/blog/azure-backup-immutable-vault-and-multi-user-authorization-setup/).

This is the order I recommend:

1. Extend the soft-delete retention to match your detection time.
2. Remove standing Owner, Contributor and Backup Contributor rights that nobody needs.
3. Route the alerts. Azure Backup raises built-in alerts for deleted backup data, but you decide who is notified through an alert processing rule. Send them to someone outside the backup team. In Recovery Services vaults, the alert fires at deletion. In Backup vaults with soft delete, it fires only after the retention ends, which is too late to undelete. Check those vaults for soft-deleted items regularly.
4. Turn on multi-user authorization, with the Resource Guard owned by another team.
5. Enable immutability, test it, then lock it.
6. Delete a test item and recover it. Repeat this yearly.

For the basics of vault types and policies, see [what Azure Backup is](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-backup-workloads-vaults-security/).

## Sources

- [Secure by default with soft delete for Azure Backup](https://learn.microsoft.com/en-us/azure/backup/secure-by-default)
- [What's new in Azure Backup](https://learn.microsoft.com/en-us/azure/backup/whats-new)
- [Configure and manage soft delete in Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-azure-enhanced-soft-delete-configure-manage)
- [Set-AzRecoveryServicesVaultProperty](https://learn.microsoft.com/en-us/powershell/module/az.recoveryservices/set-azrecoveryservicesvaultproperty)
- [Soft delete for virtual machines](https://learn.microsoft.com/en-us/azure/backup/soft-delete-virtual-machines)
- [Delete a Recovery Services vault](https://learn.microsoft.com/en-us/azure/backup/backup-azure-delete-vault)
- [Manage backups with Azure role-based access control](https://learn.microsoft.com/en-us/azure/backup/backup-rbac-rs-vault)
- [Multi-user authorization using Resource Guard](https://learn.microsoft.com/en-us/azure/backup/multi-user-authorization-concept)
- [Immutable vault for Azure Backup](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [Azure Backup monitoring and alerts](https://learn.microsoft.com/en-us/azure/backup/backup-azure-monitoring-alerts)
- [Azure Backup alert scenarios](https://learn.microsoft.com/en-us/azure/backup/monitoring-and-alerts-overview)
- [Azure deny assignments](https://learn.microsoft.com/en-us/azure/role-based-access-control/deny-assignments)
- [Long-term retention for Azure SQL Database](https://learn.microsoft.com/en-us/azure/azure-sql/database/long-term-retention-overview)
