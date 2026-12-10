---
title: "What Is Azure Files? Can It Replace Your File Server?"
summary: "What is Azure Files? A fully managed cloud file share you mount over SMB or NFS, so it can replace or cache a Windows file server without patching hardware."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-files, azure-file-sync, azure-storage-account, entra-kerberos-azure-files, microsoft-defender-for-storage, sharepoint]
video: u8jldKJ95JM
video_title: "Azure Files Explained: Replace Your Local File Server"
video_date: 2026-11-01
keypoints:
  - "Azure Files provides fully managed file shares in the cloud that Windows, Linux and macOS clients mount over SMB or NFS without extra software."
  - "Classic file shares live inside a storage account and share its limits and network rules. Microsoft.FileShares shares are top-level resources with their own limits."
  - "Microsoft.FileShares currently supports only NFS, uses the provisioned v2 billing model and does not support SMB or Azure File Sync."
  - "An SSD file share scales to 102,400 IOPS and 256 TiB, depending on what you provision. The maximum file size is 4 TiB."
  - "Encryption at rest is always on, and encryption in transit is enabled by default, which requires SMB 3.x with encryption or HTTPS."
  - "Azure File Sync keeps a Windows Server as a local cache of an Azure file share and tiers rarely used files to the cloud."
  - "My rule of thumb: documents people co-author belong in SharePoint, while app data and legacy share paths belong in Azure Files."
faq:
  - q: "Can users reach an Azure file share from home without a VPN?"
    a: "Technically yes, over SMB 3.x on the public endpoint, but many ISPs and corporate networks block outbound port 445. Microsoft's planning guide says SMB access from on-premises normally runs through a VPN or ExpressRoute with a private endpoint. For remote users without a VPN, Azure File Sync on a local server or SharePoint is often the simpler answer."
  - q: "Do users sign in with their normal work account?"
    a: "For SMB shares, yes. Azure Files supports identity-based access through on-premises AD DS, Microsoft Entra Domain Services or Microsoft Entra Kerberos, which also works for cloud-only identities on Entra joined devices. The storage account key still exists for classic shares, but Microsoft advises against it because it bypasses file ACLs."
  - q: "How do I back up an Azure file share?"
    a: "Use share snapshots and Azure Backup. Snapshots are read-only, incremental copies, with up to 200 per share. Azure Backup for SMB shares adds daily, weekly, monthly and yearly retention, soft delete and a delete lock, and it restores single files or the whole share."
  - q: "Can I switch a share from HDD to SSD later?"
    a: "No, not in place. Microsoft says you can't move a share between media tiers directly. You create a new share on the other tier and copy the data, so choose the tier before you migrate users."
  - q: "Does the new Microsoft.FileShares resource work for a Windows file server replacement?"
    a: "Not today. Microsoft.FileShares supports only NFS shares, while Windows file server workloads use SMB, and Azure File Sync works only with SMB file shares. For a Windows file server replacement you still create a classic file share in a storage account."
---

Azure Files is Microsoft's fully managed file share service in the cloud. You mount a share over SMB or NFS from Windows, Linux or macOS, just like a drive on a file server, but Microsoft runs the hardware, operating system, updates and redundancy. That makes it a direct replacement for many on-premises file servers, or a cloud back end behind one.

This guide covers how Azure Files compares with a local file server, where the new standalone Microsoft.FileShares resource fits, and when SharePoint is the better home for your files.

## What is Azure Files, in plain terms?

Azure Files is cloud storage that behaves like a network share. Microsoft describes it as fully managed file shares accessed through the industry-standard SMB and NFS protocols, mountable from cloud and on-premises clients at the same time with no extra software.

Three protocols reach the same service:

- **SMB** (3.1.1, 3.0, 2.1) for Windows, Linux and macOS, with Windows-style ACLs. This is the protocol your Windows file server already uses.
- **NFS 4.1** for Linux workloads, with POSIX permissions. NFS shares run only on SSD and are not reachable from the internet.
- **REST API** for applications that read and write files programmatically.

A share can use SMB or NFS, not both. On Windows you map it to a drive letter; on Linux you mount it to a path. The [guide to mapping network drives in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/map-network-drive-windows-11/) applies unchanged.

## Can Azure Files replace a local file server?

Yes, for most shared-drive workloads. Microsoft lists "replace or supplement on-premises file servers" as a primary use case: mount the shares directly or cache them on Windows servers with Azure File Sync.

| Task | Local file server | Azure Files |
|---|---|---|
| Hardware, disks, OS patching | You | Microsoft |
| Redundancy | Your RAID and backup | LRS, ZRS, GRS or GZRS (SSD: LRS and ZRS) |
| Permissions | NTFS ACLs, AD groups | Same Windows ACLs over SMB, identity from AD DS, Entra Domain Services or Entra Kerberos |
| Backup | Your backup product | Share snapshots and Azure Backup |
| Capacity growth | Buy disks | Change the provisioned size, up to 256 TiB per share |
| Branch offices | VPN to head office or DFS-R | Direct mount or Azure File Sync cache per site |
| Malware detection | Endpoint tools on the server | Microsoft Defender for Storage |

Two limits decide whether "direct mount" works for you. First, SMB uses port 445, and Microsoft notes that many organizations and ISPs block it outbound. From on-premises, Microsoft's guidance is a VPN or ExpressRoute with a private endpoint. Second, every file open crosses the WAN, which users notice on large CAD or media files.

That is where [Azure File Sync](https://www.m365.fm/entity/azure-file-sync/) comes in. Each registered Windows Server syncs with a central Azure file share and can use cloud tiering to keep only frequently used files local. The full namespace stays visible, and tiered files are recalled on access. If a server dies, you install the agent on a new one and let the namespace download from Azure.

My recommendation: offices with good internet and VPN or Azure-hosted clients can mount directly. Sites with slow links or heavy files should keep a small Windows Server as a File Sync cache.

## What is the new Microsoft.FileShares resource?

Microsoft.FileShares is a resource provider that deploys a file share as its own top-level Azure resource, without a storage account. Before it, every share was a child of a storage account, and that is still true for classic shares.

The differences:

- **Limits:** classic shares share their storage account's limits. A Microsoft.FileShares share has its own provisioned storage, IOPS and throughput.
- **Networking:** classic network and security rules apply at the storage account level. Microsoft.FileShares rules and private endpoints are set per share.
- **Billing:** Azure bills per top-level resource, so each share shows up separately in cost reports, which makes chargeback simple.

The catch is scope. Microsoft.FileShares currently supports only NFS, only the provisioned v2 billing model and only LRS or ZRS. It does not support SMB, Azure File Sync, soft delete, customer-managed keys or HDD. For a Windows file server replacement today, you create a classic SMB share in a storage account.

## How fast is Azure Files?

An SSD file share reaches up to 102,400 IOPS and 10,340 MiB/s per share, and an HDD provisioned v2 share reaches up to 50,000 IOPS. Both depend on what you provision. Shares scale to 256 TiB, and a single file can be 4 TiB. SSD shares deliver single-digit millisecond latency for most operations. SMB shares on SSD handle up to 12,000 metadata IOPS, and up to 35,000 with metadata caching, which helps folders with many small files.

## Is Azure Files secure?

Azure Files encrypts all data at rest. Encryption in transit is on by default and requires SMB 3.x with encryption or HTTPS. Microsoft recommends identity-based access instead of the storage account key, because the key grants full rights regardless of ACLs. With [Microsoft Entra Kerberos for Azure Files](https://www.m365.fm/community/u/mirko-p/blog/microsoft-entra-kerberos-for-azure-files-fslogix-profiles-without-a-domain-controller/), users on Entra joined devices reach shares without a domain controller line of sight. Defender for Storage adds malware detection based on file hashes for uploads through the REST API.

## When should you use SharePoint instead of Azure Files?

My rule of thumb: use SharePoint when people work on documents together, and use Azure Files when an application, a script or a legacy path like `\\server\share` must keep working.

| Need | Better fit |
|---|---|
| Co-authoring Word, Excel, PowerPoint | SharePoint or OneDrive |
| Team documents shared in Teams | SharePoint |
| Line-of-business app expecting a UNC path | Azure Files |
| Shared config or logs for several VMs | Azure Files |
| Linux or container workloads | Azure Files (NFS) |
| Large CAD or media files across branches | Azure Files with Azure File Sync |
| FSLogix profile containers | Azure Files (see [Azure Files or Azure NetApp Files for FSLogix](https://www.m365.fm/community/u/mirko-p/blog/azure-files-or-azure-netapp-files-for-fslogix-cost-and-performance-compared/)) |

My recommendation: split the file server instead of moving it in one piece. Department documents go to SharePoint, and the rest goes to Azure Files. The [file share to SharePoint migration plan](https://www.m365.fm/community/u/mirko-p/blog/file-share-to-sharepoint-migration/) covers the first half.

## What should you decide before you migrate?

Decide these first, because some can't be changed later:

1. **Media tier:** SSD or HDD. Moving between tiers means a new share and a full copy.
2. **Identity source:** AD DS, Entra Domain Services or Entra Kerberos, based on how your clients are joined.
3. **Network path:** public endpoint, service endpoint or private endpoint, and whether port 445 is open from every site.
4. **Redundancy:** ZRS or GRS for anything you can't afford to lose with a zone or region.
5. **Access pattern:** direct mount or Azure File Sync cache per site.

One more rule: keep clients, VMs and shares in the same Azure region where you can, because every extra network hop adds latency to each file operation.

## Sources

- https://learn.microsoft.com/en-us/azure/storage/files/storage-files-introduction
- https://learn.microsoft.com/en-us/azure/storage/files/storage-files-planning
- https://learn.microsoft.com/en-us/azure/storage/files/files-management-concepts
- https://learn.microsoft.com/en-us/azure/storage/files/create-file-share
- https://learn.microsoft.com/en-us/azure/storage/files/storage-files-scale-targets
- https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-introduction
- https://learn.microsoft.com/en-us/azure/storage/file-sync/file-sync-planning
