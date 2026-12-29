---
title: "Azure Blob Storage Explained: Blob Types, Tiers and Limits"
summary: "Azure Blob Storage is Microsoft's object storage for unstructured data. Learn how containers, blob types and access tiers work, and when not to use it."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [azure-blob-storage, azure-storage-account, unstructured-data, azure-data-lake-storage]
video: PzDmuMUXqW0
video_title: "Azure Blob Storage   Simply Explained"
video_date: 2026-12-05
keypoints:
  - "Azure Blob Storage is Microsoft's object storage for massive amounts of unstructured data, reached over HTTP or HTTPS."
  - "Blob Storage has three levels: storage account, container and blob. Containers can't be nested, and folders are part of the blob name by default."
  - "The blob type (block, append or page) is fixed when the blob is created and can't be changed afterward."
  - "A block blob can store up to about 190.7 TiB, an append blob about 195 GiB (more in preview) and a page blob 8 TiB."
  - "Hot, cool and cold blobs are online and respond in milliseconds. Archive is offline and can take up to 15 hours to rehydrate."
  - "Smart tier moves block blobs between hot, cool and cold automatically, but it requires a zone-redundant general-purpose v2 account."
faq:
  - q: "Is Azure Blob Storage the same as OneDrive or SharePoint?"
    a: "No. OneDrive and SharePoint are built for people who open, share and co-author documents. Blob Storage is built for applications that read and write objects through a URL, an SDK or a REST API. It has no built-in document editing or desktop sync experience."
  - q: "Is a blob container the same as a Docker container?"
    a: "No. A blob container is a grouping for blobs inside a storage account, similar to a directory in a file system. A Docker container is a running, packaged application. The two only share the name."
  - q: "Can I convert an append blob into a block blob?"
    a: "Not in place. Microsoft states that a blob's type can't be changed once the blob is created. Plan to write the data into a new blob of the type you need, and check this before you build a tiering strategy on log files."
  - q: "Can anyone on the internet open my blobs?"
    a: "Not by default. Microsoft states that anonymous access to blob data is always prohibited by default, even though every blob has a URL. Keep the account setting AllowBlobPublicAccess at false, and put content that must be public into a separate storage account."
  - q: "How much data can one storage account hold?"
    a: "Microsoft lists no limit on capacity, containers or blobs for a standard storage account. It asks customers to get in touch if they plan to store more than 100 PiB, use more than 1 Tbps of throughput or run more than 1 million transactions per second."
---

Azure Blob Storage is Microsoft's object storage service for massive amounts of unstructured data, such as images, videos, backups and logs. Each file is stored as a blob inside a container, and applications reach it over HTTP or HTTPS. There are three blob types (block, append and page) and four main access tiers (hot, cool, cold and archive).

## What is Azure Blob Storage?

Azure Blob Storage is a cloud service that stores files as objects, each with its own web address. "Blob" is short for binary large object. [Unstructured data](https://www.m365.fm/entity/unstructured-data/) is data that doesn't follow a particular data model, such as a photo, a PDF or a database backup file.

### What is Azure Blob Storage used for?

Azure Blob Storage is used for serving images and documents to browsers, streaming media, writing log files, keeping backups and archives, and holding data for analysis. It suits data that programs read and write, not shared drives or relational data.

Besides REST, PowerShell, Azure CLI and client libraries, it supports SFTP connections and mounting containers over NFS 3.0. Both need a hierarchical namespace.

Blob Storage is one of several services in a storage account. For the overview, see [Blob vs Files vs Queue vs Table](https://www.m365.fm/community/u/mirko-p/blog/azure-storage-services-blob-files-queue-table/).

## How is Azure Blob Storage organized?

Azure Blob Storage has three levels: the storage account, the container and the blob. Together they form the address of every object:

`https://myaccount.blob.core.windows.net/mycontainer/invoices/2026/march.pdf`

| Level | What it does | Naming rules |
|---|---|---|
| Storage account | Provides the unique namespace and endpoint | 3–24 characters, lowercase letters and numbers only, unique across Azure |
| Container | Groups blobs | 3–63 characters, lowercase letters, numbers and single dashes |
| Blob | Holds the data | 1–1,024 characters, case-sensitive |

Two details surprise beginners:

- **Folders aren't real by default.** In the address above, `invoices/2026/` is part of the blob name. Renaming that "folder" means processing every blob under it. Real directories need the [hierarchical namespace of Azure Data Lake Storage](https://www.m365.fm/community/u/mirko-p/blog/azure-data-lake-storage-hierarchical-namespace-when-to-enable/), which you can't switch off again.
- **Names are case-sensitive.** `Report.pdf` and `report.pdf` are two different blobs. Agree on lowercase names before the first upload.

## What are the three types of blobs in Azure?

The three types of blobs in Azure are block blobs, append blobs and page blobs. Use block blobs unless you have a specific reason not to. The type is fixed at creation, and it also decides whether you can use access tiers.

| Blob type | Built for | Maximum size | Cool, cold, archive |
|---|---|---|---|
| Block blob | Files, images, video, backups | About 190.7 TiB | Yes |
| Append blob | Logs that only grow at the end | About 195 GiB (4.75 TiB in preview) | No |
| Page blob | Random reads and writes in 512-byte pages | 8 TiB | No |

A block blob consists of up to 50,000 blocks that are uploaded separately and then committed as one object. The often-quoted 4.75 TiB limit applies to older service versions.

Append blobs accept new blocks only at the end, and existing blocks can't be updated or deleted. You also can't move them to a cooler tier. If you must keep logs for years, write them as block blobs in batches, such as one file per hour.

Page blobs are the foundation of Azure virtual machine disks. You rarely create them yourself, because managed disks handle that.

## What are the Azure Blob Storage access tiers?

The Azure Blob Storage access tiers are hot, cool, cold and archive. Choose by how often you read the data and how long you can wait for it. Cooler tiers cost less to store and more to read.

| Tier | Use it for | Minimum storage period | Time to first byte |
|---|---|---|---|
| Hot | Data in frequent use | None | Milliseconds |
| Cool | Infrequently used data | 30 days | Milliseconds |
| Cold | Rarely used data that must stay quickly available | 90 days | Milliseconds |
| Archive | Rarely used data that can wait hours | 180 days | Hours |

A Turbo tier with SSD-backed performance is in preview, and you have to apply for access.

Leaving cool, cold or archive early costs money. If you move a blob to cool and delete it after 21 days, Microsoft charges for the remaining 9 days. Overwriting the blob counts too, so a backup file that is replaced every night doesn't belong in cool.

Archive has two more limits. You must rehydrate a blob to an online tier before you can read it, which can take up to 15 hours. Archive also isn't available in accounts with ZRS, GZRS or RA-GZRS redundancy, so check this before you create the account.

### What is smart tier in Azure Blob Storage?

Smart tier is a generally available option that moves block blobs between hot, cool and cold based on usage. Data that isn't accessed for 30 days goes to cool, and after 90 days of inactivity it goes to cold. The next access brings it back to hot.

It charges a monthly monitoring fee for each object over 128 KiB, but no early deletion or data retrieval fees. It needs a standard general-purpose v2 account with zone redundancy and never uses archive. Consider smart tier when access patterns are unpredictable, and set tiers yourself when you already know the data's life cycle.

## When should you not use Azure Blob Storage?

Don't use Azure Blob Storage when software expects a file system, a disk or a database:

| You need | Better choice |
|---|---|
| A mapped network drive for users or older apps | [Azure Files](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-files-replace-file-server/) |
| A persistent disk for one virtual machine | Azure managed disks |
| Queries across rows, relations and transactions | A database such as Azure SQL Database |
| Document co-authoring in Microsoft 365 | SharePoint or OneDrive |

My rule of thumb: if an application addresses the data by URL, Blob Storage fits. If a person expects a drive letter, it doesn't.

## How do you create your first blob container?

Create a storage account, give yourself a data role, then create the container and upload a file. With an existing account, two Azure CLI commands are enough:

```azurecli
az storage container create --account-name <storage-account> \
  --name <container> --auth-mode login

az storage blob upload --account-name <storage-account> \
  --container-name <container> --name myFile.txt \
  --file myFile.txt --auth-mode login
```

If the first command fails with a permission error, check your role. Even the account owner needs explicit data permissions for this sign-in method, for example Storage Blob Data Contributor. A new role assignment can take a few minutes to take effect.

My recommendation for a first setup: a standard general-purpose v2 account, block blobs, the default hot tier and no anonymous access. Watch how the data is used for a month before you optimize tiers. Consider a premium block blob account only when you have measured a latency problem, because you can't convert a standard account into a premium one.

## Sources

- [What is Azure Blob Storage? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-overview)
- [Introduction to Azure Blob Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blobs-introduction)
- [Understanding block blobs, append blobs, and page blobs (Microsoft Learn)](https://learn.microsoft.com/en-us/rest/api/storageservices/understanding-block-blobs--append-blobs--and-page-blobs)
- [Append Block (Microsoft Learn)](https://learn.microsoft.com/en-us/rest/api/storageservices/append-block)
- [Overview of Azure page blobs (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-pageblob-overview)
- [Access tiers for blob data (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-overview)
- [Smart tier (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/access-tiers-smart)
- [Azure Data Lake Storage hierarchical namespace (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace)
- [Scalability targets for standard storage accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/common/scalability-targets-standard-account)
- [Storage account overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/common/storage-account-overview)
- [Introduction to Azure Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/common/storage-introduction)
- [Premium block blob storage accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-blob-block-blob-premium)
- [Prevent anonymous read access to blob data (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/anonymous-read-access-prevent)
- [Manage blob containers using PowerShell (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/blob-containers-powershell)
- [SFTP support for Azure Blob Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/secure-file-transfer-protocol-support)
- [NFS 3.0 protocol support for Azure Blob Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/network-file-system-protocol-support)
- [Overview of Azure managed disks (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview)
- [Quickstart: Manage blobs with Azure CLI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/storage-quickstart-blobs-cli)
